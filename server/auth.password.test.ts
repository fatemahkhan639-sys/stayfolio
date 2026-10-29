import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "./auth";

describe("local password authentication", () => {
  it("hashes a password and verifies only the original value", async () => {
    const hash = await hashPassword("correct horse battery staple");
    expect(hash).not.toContain("correct horse");
    await expect(verifyPassword("correct horse battery staple", hash)).resolves.toBe(true);
    await expect(verifyPassword("incorrect password", hash)).resolves.toBe(false);
  });
});
