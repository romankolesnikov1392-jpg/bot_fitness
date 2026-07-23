import { Router } from 'express';
import { prisma } from '../prisma/client.js';
import { telegramAuth } from '../middleware/telegramAuth.js';
import { onboardingSchema } from '../validation/onboarding.schema.js';
import { serializeUser } from '../utils/serializeUser.js';

export const onboardingRoute = Router();

onboardingRoute.post('/', telegramAuth, async (req, res, next) => {
  try {
    const input = onboardingSchema.parse(req.body);
    const telegramId = BigInt(req.telegramUser!.id);

    const user = await prisma.user.upsert({
      where: { telegramId },
      create: { telegramId, ...input },
      update: { ...input },
    });

    res.status(200).json({ user: serializeUser(user) });
  } catch (err) {
    next(err);
  }
});
