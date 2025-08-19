import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import { apiLimiter } from './middleware/rateLimit.js';
import authRoutes from './routes/authRoutes.js';
import deviceRoutes from './routes/deviceRoutes.js';
import { notFound, errorHandler } from './middleware/error.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// Rate limit unauthenticated endpoints per IP
app.use('/auth', apiLimiter, authRoutes);
app.use('/devices', deviceRoutes);

app.get('/', (req, res) => res.json({ ok: true, name: 'Curvvtech Device API' }));

app.use(notFound);
app.use(errorHandler);

export default app;
