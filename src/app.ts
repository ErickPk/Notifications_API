import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import notificationRoutes from './routes/notification.routes';

const app: Application = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/notifications', notificationRoutes);

// Health Check
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', service: 'Notification API' });
});

export default app;
