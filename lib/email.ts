import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
    tls: {
        rejectUnauthorized: false
    }
});

export const sendEmail = async (to: string, subject: string, html: string, plainText?: string) => {
    try {
        const rawFrom = (process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER || '').trim();
        const formattedFrom = rawFrom && !rawFrom.includes('<') ? `BillGST <${rawFrom}>` : rawFrom;
        const text = plainText || html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

        const info = await transporter.sendMail({
            from: formattedFrom, // sender address
            replyTo: rawFrom || undefined,
            to, // list of receivers
            subject, // Subject line
            text, // plain text fallback helps avoid spam filters
            html, // html body
        });
        console.log('Message sent: %s', info.messageId);
        return true;
    } catch (error) {
        console.error('Error sending email:', error);
        return false;
    }
};
