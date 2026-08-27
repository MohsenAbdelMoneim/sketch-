import { describe, expect, it } from "vitest";

describe("Resend credentials", () => {
  it("has a server-only API key configured without sending a message", () => {
    const apiKey = process.env.RESEND_API_KEY;
    expect(apiKey, "RESEND_API_KEY must be configured").toBeTruthy();
    expect(apiKey).toMatch(/^re_/);
    expect(process.env.CONTACT_TO_EMAIL).toBe("mt9276404@gmail.com");
  });
});
