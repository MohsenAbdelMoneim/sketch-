const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value, maxLength) {
  return String(value ?? "").trim().slice(0, maxLength);
}

export function registerContactRoute(app) {
  app.post("/api/contact", async (req, res) => {
    const name = clean(req.body?.name, 120);
    const email = clean(req.body?.email, 320);
    const phone = clean(req.body?.phone, 40);
    const message = clean(req.body?.message, 4000);

    if (!name || !EMAIL_PATTERN.test(email) || !phone || message.length < 10) {
      return res.status(400).json({ success: false, message: "يرجى إدخال بيانات صحيحة وكاملة." });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    if (!apiKey || !to) {
      console.error("[Contact] Missing RESEND_API_KEY or CONTACT_TO_EMAIL");
      return res.status(503).json({ success: false, message: "خدمة البريد غير مهيأة حاليًا." });
    }

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [to],
          reply_to: email,
          subject: `رسالة جديدة من ${name} — ملفك الشخصي`,
          text: `الاسم: ${name}\nالبريد: ${email}\nالهاتف: ${phone}\n\nالرسالة:\n${message}`,
        }),
      });

      if (!response.ok) {
        const details = await response.text();
        console.error("[Contact] Resend rejected email:", response.status, details);
        return res.status(502).json({ success: false, message: "تعذر إرسال الرسالة إلى البريد." });
      }

      return res.status(200).json({ success: true });
    } catch (error) {
      console.error("[Contact] Email request failed:", error);
      return res.status(502).json({ success: false, message: "تعذر الاتصال بخدمة البريد." });
    }
  });
}
