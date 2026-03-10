import { Router } from 'express';
import { sendEmailNotification } from '../controllers/notification.controller';

const router = Router();

// POST /api/notifications/email
router.post('/email', sendEmailNotification);

export default router;
