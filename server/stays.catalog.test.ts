import { describe, expect, it } from "vitest";
import { calculateBookingFees, calculateNights, filterStays, formatMoney, getReservationSummary, getStayBySlug, isValidDateRange } from "../shared/stays";

describe("Stayfolio catalog helpers", () => {
  it("finds a stay by slug", () => {
    expect(getStayBySlug("casa-lumina")?.name).toBe("Casa Lumina");
    expect(getStayBySlug("does-not-exist")).toBeUndefined();
  });

  it("filters by destination, category, and budget", () => {
    expect(filterStays("Bali")).toHaveLength(1);
    expect(filterStays(undefined, "City apartments")).toHaveLength(1);
    expect(filterStays(undefined, undefined, undefined, 200).every((stay) => stay.pricePerNight <= 200)).toBe(true);
  });

  it("calculates nights and transparent booking fees", () => {
    expect(calculateNights("2026-06-14", "2026-06-18")).toBe(4);
    expect(calculateBookingFees(420, 4)).toEqual({ subtotal: 1680, cleaning: 42, service: 168, taxes: 202, total: 2092 });
    expect(formatMoney(2092)).toBe("$2,092");
  });

  it("rejects incomplete or reversed booking date ranges", () => {
    expect(isValidDateRange("2026-06-14", "2026-06-18")).toBe(true);
    expect(isValidDateRange("2026-06-18", "2026-06-18")).toBe(false);
    expect(isValidDateRange("2026-06-19", "2026-06-18")).toBe(false);
    expect(isValidDateRange("not-a-date", "2026-06-18")).toBe(false);
  });

  it("creates a reservation summary with the selected guests", () => {
    const stay = getStayBySlug("casa-lumina")!;
    const summary = getReservationSummary(stay, "2026-06-14", "2026-06-18", 2);
    expect(summary).toMatchObject({ propertyName: "Casa Lumina", propertySlug: "casa-lumina", guestCount: 2, status: "confirmed" });
    expect(summary.totalAmount).toBe(2092);
  });
});
