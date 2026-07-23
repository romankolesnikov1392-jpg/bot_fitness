import { InlineKeyboard, type Bot } from 'grammy';
import { env } from '../env.js';

export function registerStartHandler(bot: Bot): void {
  bot.command('start', async (ctx) => {
    const keyboard = new InlineKeyboard().webApp('Открыть Zakalka', env.MINI_APP_URL);

    await ctx.reply('Добро пожаловать в Zakalka — трекер тренировок для новичков в зале.', {
      reply_markup: keyboard,
    });
  });
}
