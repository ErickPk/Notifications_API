import { Request, Response } from 'express';
import { EmailService } from '../services/email.service';

const emailService = new EmailService();

export const sendEmailNotification = async (req: Request, res: Response): Promise<void> => {
    try {
        const { to, subject, body } = req.body;

        // Basic validation
        if (!to || !subject || !body) {
            res.status(400).json({ error: 'Missing required fields: to, subject, body' });
            return;
        }

        // Send Email
        await emailService.sendEmail(to, subject, body);

        res.status(200).json({
            message: 'Email sent successfully',
            recipient: to
        });
    } catch (error) {
        console.error('Error in sendEmailNotification:', error);
        res.status(500).json({ error: 'Failed to send email notification' });
    }
};
