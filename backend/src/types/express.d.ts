import type { TelegramInitDataUser } from '../lib/telegram/validateInitData.js';

declare global {
  namespace Express {
    interface Request {
      telegramUser?: TelegramInitDataUser;
    }
  }
}

export {};
