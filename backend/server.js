import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const OWNER_EMAIL = process.env.OWNER_EMAIL || "shivamkumaar2004@gmail.com";
const OWNER_WHATSAPP = process.env.OWNER_WHATSAPP || "917493056960";

const resend = new Resend(process.env.RESEND_API_KEY);

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://shivamfolio.onrender.com",
      process.env.FRONTEND_URL,
    ].filter(Boolean),
    methods: ["GET", "POST", "OPTIONS"],
    credentials: true,
  }),
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/contact", async (req, res) => {
  const {
    clientName,
    clientEmail,
    clientWhatsapp,
    selectedService,
    customNeed,
    helpDetails,
    trustedWork,
  } = req.body ?? {};

  if (!clientName || !clientEmail || !clientWhatsapp || !helpDetails) {
    return res.status(400).json({ error: "Missing required contact fields." });
  }

  const finalNeed = customNeed?.trim()
    ? `${selectedService} (${customNeed.trim()})`
    : selectedService;

  const commitment = trustedWork
    ? "Ready to begin with full trust"
    : "Initial discussion";

  const summaryText = [
    `Hi Shivam, I would like to work with you.`,
    `• Name: ${clientName}`,
    `• Looking for: ${finalNeed}`,
    `• How you can help: ${helpDetails}`,
    `• Client WhatsApp: ${clientWhatsapp}`,
    `• Client Email: ${clientEmail}`,
    `• Commitment: ${commitment}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(summaryText)}`;

  try {
    const { data, error } = await resend.emails.send({
      from: "Portfolio Inquiry <onboarding@resend.dev>",
      to: [OWNER_EMAIL],
      replyTo: clientEmail,
      subject: `New Portfolio Inquiry from ${clientName} — ${finalNeed}`,
      text: summaryText,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
          <h2 style="margin-bottom: 12px;">New Portfolio Collaboration Inquiry</h2>
          <p><strong>Name:</strong> ${clientName}</p>
          <p><strong>Email:</strong> ${clientEmail}</p>
          <p><strong>WhatsApp:</strong> ${clientWhatsapp}</p>
          <p><strong>Looking for:</strong> ${finalNeed}</p>
          <p><strong>How you can help:</strong><br/>${String(helpDetails).replace(/\n/g, "<br/>")}</p>
          <p><strong>Commitment:</strong> ${commitment}</p>
        </div>
      `,
    });

    if (error) {
      return res.status(502).json({ error: error.message, whatsappUrl });
    }

    return res.json({ success: true, id: data?.id, whatsappUrl });
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : "Failed to send email",
      whatsappUrl,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Portfolio backend listening on http://localhost:${PORT}`);
});
