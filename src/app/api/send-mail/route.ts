import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
    const body = await req.json().catch(() => null);
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const businessName = typeof body?.businessName === 'string' ? body.businessName.trim() : '';
    const projectDescription = typeof body?.projectDescription === 'string' ? body.projectDescription.trim() : '';

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !businessName || !projectDescription) {
        return NextResponse.json({ message: 'Enter your name, a valid email, business name and project description.' }, { status: 400 });
    }

    const emailUser = process.env.EMAIL_USER?.trim();
    const emailPass = process.env.EMAIL_PASS?.trim();

    if (!emailUser || !emailPass) {
        return NextResponse.json({ message: 'The contact form is temporarily unavailable. Please use the email or WhatsApp link.' }, { status: 503 });
    }

    try {
        const transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 465,
            secure: true,
            auth: { user: emailUser, pass: emailPass },
        });

        await transporter.sendMail({
            from: `NoctraTech <${emailUser}>`,
            to: emailUser,
            replyTo: email,
            subject: 'New NoctraTech project enquiry',
            text: `Name: ${name}\nEmail: ${email}\nBusiness: ${businessName}\n\nProject description:\n${projectDescription}`,
        });

        return NextResponse.json({ message: 'Request sent.' }, { status: 200 });
    } catch {
        console.error('NoctraTech contact email delivery failed.');
        return NextResponse.json({ message: 'Could not send your request. Please try again or use the email link.' }, { status: 502 });
    }
}
