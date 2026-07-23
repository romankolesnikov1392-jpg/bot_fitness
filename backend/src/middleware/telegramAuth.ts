import type { NextFunction, Request, Response } from 'express';
import { env } from '../env.js';
import { validateInitData } from '../lib/telegram/validateInitData.js';

const AUTH_SCHEME = 'tma ';

/**
 * Protects a route by requiring `Authorization: tma <raw initData>`.
 * Re-validates the HMAC signature on every request (no session/JWT layer yet)
 * and attaches the verified Telegram user to `req.telegramUser`.
 */
export function telegramAuth(req: Request, res: Response, next: NextFunction): void {
  const header = req.header('authorization') ?? '';
  if (!header.startsWith(AUTH_SCHEME)) {
    res.status(401).json({ error: 'UNAUTHORIZED', message: 'Missing Telegram initData' });
    return;
  }

  const rawInitData = header.slice(AUTH_SCHEME.length);
  const result = validateInitData(rawInitData, env.BOT_TOKEN, {
    maxAgeSeconds: env.INIT_DATA_MAX_AGE_SECONDS,
  });

  if (!result.ok) {
    res.status(401).json({ error: 'UNAUTHORIZED', message: `Invalid initData: ${result.reason}` });
    return;
  }

  req.telegramUser = result.user;
  next();
}
