import { Router } from 'express';
import { prisma } from '../prisma/client.js';
import { telegramAuth } from '../middleware/telegramAuth.js';
import { serializeUser } from '../utils/serializeUser.js';

export const usersRoute = Router();

usersRoute.get('/me', telegramAuth, async (req, res, next) => {
  try {
    const telegramId = BigInt(req.telegramUser!.id);
    const user = await prisma.user.findUnique({ where: { telegramId } });

    if (!user) {
      res.status(404).json({ error: 'NOT_FOUND' });
      return;
    }

    res.status(200).json({ user: serializeUser(user) });
  } catch (err) {
    next(err);
  }
});
