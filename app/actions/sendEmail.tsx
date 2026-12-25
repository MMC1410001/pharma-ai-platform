// lib/sendEmail.ts
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

type SendEmailParams = {
  to: string;
  subject: string;
  html?: string;
  text?: string;
};

export async function sendEmail({ to, subject, html, text }: SendEmailParams) {
  try {
    const mailOptions = {
      from: process.env.SMTP_USER,
      to,
      subject,
      html,
      text,
    };

    const info = await transporter.sendMail(mailOptions);
    //console.log('Email sent:', info.messageId);
    return { success: true };
  } catch (err) {
    console.error('Error sending email:', err);
    return { success: false, error: err };
  }
}
