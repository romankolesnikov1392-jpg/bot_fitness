import { Bot } from 'grammy';
import { env } from './env.js';
import { registerStartHandler } from './handlers/start.js';

export function createBot() {
  const bot = new Bot(env.BOT_TOKEN);

  registerStartHandler(bot);

  return bot;
}
