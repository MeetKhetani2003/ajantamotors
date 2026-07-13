"use server";

import nodemailer from "nodemailer";

export async function submitInquiry(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const product = formData.get("product") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !phone) {
    return { success: false, error: "Missing required fields." };
  }

  try {
    // Note: To use Gmail, you'll need an App Password in SMTP_PASS, not your regular password.
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // 1. Email to Business
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
      subject: `New Inquiry from ${name} - ${product || "General"}`,
      text: `
You have received a new inquiry from the website.

Name: ${name}
Email: ${email}
Phone: ${phone}
Product: ${product || "General Inquiry"}

Message:
${message || "No message provided."}
      `,
    });

    // 2. Email to Customer
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: email,
      subject: `Inquiry Received - Ajanta Motor & Pumps`,
      text: `
Dear ${name},

Thank you for contacting Ajanta Motor & Pumps. This email is to confirm that we have successfully received your inquiry regarding "${product || "our products"}".

Our team will review your request and get back to you at ${phone} or this email address shortly.

Best regards,
Ajanta Motor & Pumps Team
      `,
    });

    return { success: true };
  } catch (error: any) {
    console.error("Email sending error:", error);
    return { success: false, error: "Failed to send inquiry. Please check your mail credentials." };
  }
}
