import { and, desc, eq, gt, like, lt, lte, gte, ne } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, stays, reservations, savedStays } from "../drizzle/schema";
import { ENV } from "./_core/env";
import { featuredStays, filterStays, isValidDateRange, type Stay } from "../shared/stays";

let _db: ReturnType<typeof drizzle> | null = null;
const localReservations: Array<{ id: number; userId: number; stayId: number; checkIn: Date; checkOut: Date; guestCount: number; totalAmount: number; status: "confirmed"; createdAt: Date }> = [];

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try { _db = drizzle(process.env.DATABASE_URL); } catch (error) { console.warn("[Database] Failed to connect:", error); }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) return;
  const values: InsertUser = { openId: user.openId };
  const updateSet: Record<string, unknown> = {};
  for (const field of ["name", "email", "loginMethod"] as const) {
    if (user[field] !== undefined) { values[field] = user[field] ?? null; updateSet[field] = user[field] ?? null; }
  }
  values.lastSignedIn = user.lastSignedIn ?? new Date();
  updateSet.lastSignedIn = values.lastSignedIn;
  if (user.role || user.openId === ENV.ownerOpenId) { values.role = user.role ?? "admin"; updateSet.role = values.role; }
  await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result[0];
}

export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
  return result[0];
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result[0];
}

export async function createEmailUser(input: { email: string; name: string; passwordHash: string }) {
  const db = await getDb();
  if (!db) throw new Error("Database is not configured");
  const openId = `email:${input.email}`;
  const result = await db.insert(users).values({
    openId,
    name: input.name,
    email: input.email,
    passwordHash: input.passwordHash,
    loginMethod: "password",
    lastSignedIn: new Date(),
  });
  const user = await getUserByOpenId(openId);
  if (!user) throw new Error(`Failed to create user ${String(result[0].insertId)}`);
  return user;
}

export async function setEmailPassword(userId: number, input: { name: string; passwordHash: string }) {
  const db = await getDb();
  if (!db) throw new Error("Database is not configured");
  await db.update(users).set({ name: input.name, passwordHash: input.passwordHash, loginMethod: "password", lastSignedIn: new Date() }).where(eq(users.id, userId));
  return getUserById(userId);
}

export async function listStays(input: { destination?: string; category?: string; minPrice?: number; maxPrice?: number } = {}): Promise<Stay[]> {
  const db = await getDb();
  if (!db) return filterStays(input.destination, input.category, input.minPrice, input.maxPrice);
  try {
    const conditions = [];
    if (input.category) conditions.push(eq(stays.category, input.category));
    if (input.minPrice) conditions.push(gte(stays.pricePerNight, String(input.minPrice)));
    if (input.maxPrice) conditions.push(lte(stays.pricePerNight, String(input.maxPrice)));
    const rows = await db.select().from(stays).where(conditions.length ? and(...conditions) : undefined).orderBy(desc(stays.isFeatured), desc(stays.rating));
    if (!rows.length) return filterStays(input.destination, input.category, input.minPrice, input.maxPrice);
    const search = input.destination?.trim().toLowerCase();
    return rows.filter((row) => !search || `${row.name} ${row.location} ${row.country}`.toLowerCase().includes(search)).map((row) => ({ ...row, pricePerNight: Number(row.pricePerNight), rating: Number(row.rating), isFeatured: Boolean(row.isFeatured), gallery: row.gallery ?? [row.imageUrl], amenities: row.amenities ?? [] })) as Stay[];
  } catch { return filterStays(input.destination, input.category, input.minPrice, input.maxPrice); }
}

export async function getStayBySlugFromDb(slug: string): Promise<Stay | undefined> {
  const db = await getDb();
  if (!db) return featuredStays.find((stay) => stay.slug === slug);
  try {
    const rows = await db.select().from(stays).where(eq(stays.slug, slug)).limit(1);
    const row = rows[0];
    return row ? ({ ...row, pricePerNight: Number(row.pricePerNight), rating: Number(row.rating), isFeatured: Boolean(row.isFeatured), gallery: row.gallery ?? [row.imageUrl], amenities: row.amenities ?? [] } as Stay) : featuredStays.find((stay) => stay.slug === slug);
  } catch { return featuredStays.find((stay) => stay.slug === slug); }
}

export async function createReservation(input: { userId: number; stayId: number; checkIn: Date; checkOut: Date; guestCount: number; totalAmount: number }) {
  const checkIn = input.checkIn.toISOString().slice(0, 10);
  const checkOut = input.checkOut.toISOString().slice(0, 10);
  if (!isValidDateRange(checkIn, checkOut)) throw new Error("Check-out must be after check-in.");
  const db = await getDb();
  if (!db) {
    const reservation = { ...input, id: Date.now(), status: "confirmed" as const, createdAt: new Date() };
    localReservations.unshift(reservation);
    return reservation;
  }
  const available = await isStayAvailable(input.stayId, input.checkIn, input.checkOut);
  if (!available) throw new Error("These dates are no longer available.");
  const result = await db.insert(reservations).values({ ...input, totalAmount: String(input.totalAmount), status: "confirmed" });
  return { ...input, id: Number(result[0].insertId), status: "confirmed" as const };
}

export async function isStayAvailable(stayId: number, checkIn: Date, checkOut: Date) {
  const db = await getDb();
  if (!db) return true;
  const conflicts = await db.select({ id: reservations.id }).from(reservations).where(and(eq(reservations.stayId, stayId), ne(reservations.status, "cancelled"), lt(reservations.checkIn, checkOut), gt(reservations.checkOut, checkIn))).limit(1);
  return conflicts.length === 0;
}

export async function listReservations(userId: number) {
  const db = await getDb();
  if (!db) {
    return localReservations.filter((reservation) => reservation.userId === userId).map((reservation) => ({
      ...reservation,
      stay: featuredStays.find((catalogStay) => catalogStay.id === reservation.stayId) ?? null,
    }));
  }
  const rows = await db.select({ reservation: reservations, stay: stays }).from(reservations).leftJoin(stays, eq(reservations.stayId, stays.id)).where(eq(reservations.userId, userId)).orderBy(desc(reservations.createdAt));
  return rows.map(({ reservation, stay }) => ({
    ...reservation,
    totalAmount: Number(reservation.totalAmount),
    stay: stay ? { ...stay, pricePerNight: Number(stay.pricePerNight), rating: Number(stay.rating), isFeatured: Boolean(stay.isFeatured), gallery: stay.gallery ?? [stay.imageUrl], amenities: stay.amenities ?? [] } : featuredStays.find((catalogStay) => catalogStay.id === reservation.stayId) ?? null,
  }));
}

export async function toggleSavedStay(userId: number, stayId: number) {
  const db = await getDb();
  if (!db) return { saved: true };
  const existing = await db.select().from(savedStays).where(and(eq(savedStays.userId, userId), eq(savedStays.stayId, stayId))).limit(1);
  if (existing[0]) { await db.delete(savedStays).where(eq(savedStays.id, existing[0].id)); return { saved: false }; }
  await db.insert(savedStays).values({ userId, stayId });
  return { saved: true };
}
