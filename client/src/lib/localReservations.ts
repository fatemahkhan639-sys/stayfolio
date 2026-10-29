import type { Stay } from "@shared/stays";

export type LocalReservation = {
  id: number;
  stayId: number;
  checkIn: string;
  checkOut: string;
  guestCount: number;
  totalAmount: number;
  status: "confirmed";
  stay: Stay;
};

const storageKey = (userId: number) => `stayfolio:reservations:${userId}`;

export function readLocalReservations(userId: number): LocalReservation[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(storageKey(userId));
    if (!stored) return [];
    const parsed = JSON.parse(stored) as unknown;
    return Array.isArray(parsed) ? parsed.filter(isLocalReservation) : [];
  } catch {
    return [];
  }
}

export function saveLocalReservation(userId: number, reservation: LocalReservation) {
  if (typeof window === "undefined") return;
  const reservations = readLocalReservations(userId).filter((item) => item.id !== reservation.id);
  window.localStorage.setItem(storageKey(userId), JSON.stringify([reservation, ...reservations]));
}

function isLocalReservation(value: unknown): value is LocalReservation {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<LocalReservation>;
  return typeof item.id === "number" && typeof item.stayId === "number" && typeof item.checkIn === "string" && typeof item.checkOut === "string" && typeof item.guestCount === "number" && typeof item.totalAmount === "number" && item.status === "confirmed" && Boolean(item.stay?.slug);
}
