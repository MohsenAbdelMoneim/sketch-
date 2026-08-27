import { describe, expect, it, vi, afterEach } from "vitest";
import { registerContactRoute } from "./contact.js";

describe("contact route", () => {
  afterEach(() => vi.restoreAllMocks());

  it("validates input and sends a safe payload to Resend", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_TO_EMAIL = "mt9276404@gmail.com";
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ id: "email_123" }), { status: 200 }));
    const routes = {};
    registerContactRoute({ post: (path, handler) => { routes[path] = handler; } });
    const json = vi.fn();
    const res = { status: vi.fn().mockReturnThis(), json };

    await routes["/api/contact"]({ body: { name: "عميل", email: "client@example.com", phone: "01000000000", message: "أريد بناء صفحة هبوط احترافية." } }, res);

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0][0]).toBe("https://api.resend.com/emails");
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).to).toEqual(["mt9276404@gmail.com"]);
    expect(json).toHaveBeenCalledWith({ success: true });
  });
});
