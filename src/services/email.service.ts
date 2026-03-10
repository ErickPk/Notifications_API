import nodemailer from 'nodemailer';

export class EmailService {
    private transporter: nodemailer.Transporter;

    constructor() {
        // Para empezar, configuraremos un "Fake SMTP" llamado Ethereal Email que Nodemailer provee para pruebas,
        // o utilizará credenciales reales si existen en el .env.
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.ethereal.email',
            port: parseInt(process.env.SMTP_PORT || '587'),
            auth: {
                user: process.env.SMTP_USER || 'fake_user_generate_later@ethereal.email',
                pass: process.env.SMTP_PASS || 'fake_password',
            },
        });
    }

    public async sendEmail(to: string, subject: string, body: string): Promise<any> {
        try {
            const mailOptions = {
                from: process.env.EMAIL_FROM || '"AstraVentura Notifications" <no-reply@astraventura.com>',
                to,
                subject,
                text: body,
                html: `<p>${body}</p>`,
            };

            const info = await this.transporter.sendMail(mailOptions);
            
            // Si usamos Ethereal (correos de prueba), imprimimos la URL para ver el resultado:
            if (!process.env.SMTP_HOST) {
                 console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
            }
            
            return info;
        } catch (error) {
            console.error('Error sending email via Nodemailer:', error);
            throw error;
        }
    }
}
