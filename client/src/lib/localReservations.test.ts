import { beforeEach, describe, expect, it } from "vitest";
import { readLocalReservations, saveLocalReservation, type LocalReservation } from "./localReservations";

const stay = {
  id: 2,
  slug: "the-cedar-house",
  name: "The Cedar House",
  location: "Ubud, Bali",
  country: "Indonesia",
  description: "A quiet jungle villa.",
  imageUrl: "https://example.com/stay.jpg",
  gallery: ["https://example.com/stay.jpg"],
  pricePerNight: 185,
  rating: 4.88,
  reviewCount: 96,
  category: "Jungle retreats",
  guests: 4,
  bedrooms: 2,
  beds: 2,
  amenities: ["Pool"],
  hostName: "Made",
  hostInitials: "M",
  isFeatured: true,
};

const reservation: LocalReservation = {
  id: 101,
  stayId: 2,
  checkIn: "2026-10-01",
  checkOut: "2026-10-04",
  guestCount: 2,
  totalAmount: 740,
  status: "confirmed",
  stay,
};

function createStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  };
}

describe("local reservation persistence", () => {
  beforeEach(() => {
    globalThis.window = { localStorage: createStorage() } as unknown as Window & typeof globalThis;
  });

  it("stores and reads reservations for the signed-in user", () => {
    saveLocalReservation(7, reservation);
    expect(readLocalReservations(7)).toEqual([reservation]);
    expect(readLocalReservations(8)).toEqual([]);
  });

  it("ignores malformed browser data", () => {
    window.localStorage.setItem("stayfolio:reservations:7", JSON.stringify([{ id: "bad" }]));
    expect(readLocalReservations(7)).toEqual([]);
  });
});
