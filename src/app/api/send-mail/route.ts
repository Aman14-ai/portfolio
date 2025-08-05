import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  const { name, emailAddress, subject , text } = await req.json();
  
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'amancode2005@gmail.com',
        pass: 'wheb cosc wwkz hxrc'
    }
  });

  const mailOptions = {
    from: emailAddress,
    to: 'amancode2005@gmail.com',
    subject: `New message from ${name} - ${subject}`,
    text: text,
  };

  try {
    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error });
  }
}
