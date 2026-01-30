import nodemailer from "nodemailer";

export async function sendRegistrationEmail({
  to,
  name,
  eventName,
  registrationId,
}: {
  to: string;
  name: string;
  eventName: string;
  registrationId: string;
}) {
  if (!to) throw new Error("No recipient email provided");

  // ✅ Temporary debug logs for environment
  console.log("📦 Email environment check:");
  console.log("EMAIL_USER:", process.env.EMAIL_USER || "❌ MISSING");
  if (process.env.EMAIL_PASS) {
    console.log(
      "EMAIL_PASS: ✅ Present (" +
        process.env.EMAIL_PASS.slice(0, 2) +
        "***" +
        process.env.EMAIL_PASS.slice(-2) +
        ")"
    );
  } else {
    console.log("EMAIL_PASS: ❌ MISSING");
  }

  const smtpConfig = {
    host: "smtp.zoho.com",
    port: 465,
    secure: true, // SSL
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  };

  let transporter;

  try {
    // First try with SSL (port 465)
    transporter = nodemailer.createTransport(smtpConfig);
    await transporter.verify();
    console.log("✅ SMTP connection verified on port 465 (SSL)");
  } catch (err) {
    console.warn("⚠️ SSL (465) connection failed, retrying with STARTTLS (587)...", err);

    // Fallback to port 587 STARTTLS
    transporter = nodemailer.createTransport({
      ...smtpConfig,
      port: 587,
      secure: false, // STARTTLS
    });

    try {
      await transporter.verify();
      console.log("✅ SMTP connection verified on port 587 (STARTTLS)");
    } catch (finalErr) {
      console.error("❌ Failed to connect to Zoho SMTP:", finalErr);
      throw new Error("Failed to connect to Zoho SMTP server");
    }
  }

  const mailOptions = {
    from: `"FES Portal" <${process.env.EMAIL_USER}>`,
    to,
    subject: `🎉 Registration Confirmed for ${eventName}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; background: #f9fafb; color: #111827;">
        <h2>Hello ${name},</h2>
        <p>Thank you for registering for <strong>${eventName}</strong>!</p>
        <p>Your registration ID is:</p>
        <div style="background:#f1f5f9;padding:10px;border-radius:6px;font-size:16px;font-family:monospace;">
          ${registrationId}
        </div>
        <p style="margin-top:20px;">We'll keep you updated with event details soon.</p>
        <hr style="margin-top:30px;"/>
        <p style="font-size:12px;color:#6b7280;">This is an automated email from the FES Portal. Please do not reply.</p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent successfully to ${to}:`, info.messageId);
    return info;
  } catch (error) {
    console.error("❌ Error sending email:", error);
    throw error;
  }
}
