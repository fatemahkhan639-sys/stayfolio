import { promisify } from "node:util";
import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { jwtVerify, SignJWT } from "jose";
import { parse as parseCookieHeader } from "cookie";
import type { Request } from "express";
import type { User } from "../drizzle/schema";
import { COOKIE_NAME, ONE_YEAR_MS } from "../shared/const";
import { getUserById } from "./db";
import { ENV } from "./_core/env";

const scrypt = promisify(scryptCallback);
const SESSION_ISSUER = "stayfolio";

type SessionPayload = { userId: number; email: string };

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = (await scrypt(password, salt, 64)) as Buffer;
  return `${salt}:${derivedKey.toString("hex")}`;
}

export async function verifyPassword(password: string, storedHash: string) {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key) return false;
  const derivedKey = (await scrypt(password, salt, 64)) as Buffer;
  const storedKey = Buffer.from(key, "hex");
  return storedKey.length === derivedKey.length && timingSafeEqual(storedKey, derivedKey);
}

function getSecret() {
  if (!ENV.cookieSecret) throw new Error("JWT_SECRET is required for local authentication");
  return new TextEncoder().encode(ENV.cookieSecret);
}

export async function createEmailSession(user: User) {
  return new SignJWT({ userId: user.id, email: user.email ?? "" } satisfies SessionPayload)
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuer(SESSION_ISSUER)
    .setIssuedAt()
    .setExpirationTime(Math.floor((Date.now() + ONE_YEAR_MS) / 1000))
    .sign(getSecret());
}

export async function authenticateEmailRequest(req: Request): Promise<User | null> {
  const token = parseCookieHeader(req.headers.cookie ?? "")[COOKIE_NAME];
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret(), { algorithms: ["HS256"], issuer: SESSION_ISSUER });
    const userId = typeof payload.userId === "number" ? payload.userId : Number(payload.userId);
    if (!Number.isInteger(userId) || userId < 1) return null;
    return (await getUserById(userId)) ?? null;
  } catch {
    return null;
  }
}
