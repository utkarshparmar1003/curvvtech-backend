import rateLimit from 'express-rate-limit';
import { config } from '../config.js';

export const apiLimiter = rateLimit({
  windowMs: config.rateLimitWindowMs,
  max: config.rateLimitMax,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req, res) => {
    // Per-user if authenticated, else per-IP
    if (req.user && req.user.id) return `user:${req.user.id}`;
    return `ip:${req.ip}`;
  },
});
