// app/api/contact/route.ts
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';


export async function POST(req){
  const body = await req.json();
  const { email, subject,html } = body;

  if (!email || !subject) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  try {
    // Configure transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'user@example.com',
        pass: 'kkdvxfkowxuccrdx',
      },
    });

//console.log("transporter",transporter);
//console.log('Auth Config:', transporter.options.auth);

    // Compose mail
    const mailOptions = {
      from: "user@example.com",
      to: email, // send confirmation to user
      subject: subject,
      text: html,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ error: 'Email failed to send' }, { status: 500 });
  }
}
