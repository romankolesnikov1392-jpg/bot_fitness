import crypto from 'node:crypto';

export interface TelegramInitDataUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
  photo_url?: string;
}

export type ValidateInitDataResult =
  | { ok: true; user: TelegramInitDataUser; authDate: number }
  | {
      ok: false;
      reason: 'MISSING_HASH' | 'MALFORMED' | 'MISSING_USER' | 'INVALID_HASH' | 'EXPIRED';
    };

/**
 * Verifies the HMAC-SHA256 signature Telegram attaches to Mini App initData.
 * See https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
 */
export function validateInitData(
  rawInitData: string,
  botToken: string,
  { maxAgeSeconds = 86400 }: { maxAgeSeconds?: number } = {},
): ValidateInitDataResult {
  const params = new URLSearchParams(rawInitData);
  const hash = params.get('hash');
  if (!hash) return { ok: false, reason: 'MISSING_HASH' };
  params.delete('hash');

  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');

  const secretKey = crypto.createHmac('sha256', 'WebAppData').update(botToken).digest();
  const computedHash = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex');

  const computedHashBuffer = Buffer.from(computedHash, 'hex');
  const receivedHashBuffer = Buffer.from(hash, 'hex');
  const validHash =
    computedHashBuffer.length === receivedHashBuffer.length &&
    crypto.timingSafeEqual(computedHashBuffer, receivedHashBuffer);
  if (!validHash) return { ok: false, reason: 'INVALID_HASH' };

  const authDateRaw = params.get('auth_date');
  if (!authDateRaw) return { ok: false, reason: 'MALFORMED' };
  const authDate = Number(authDateRaw);
  if (!Number.isFinite(authDate)) return { ok: false, reason: 'MALFORMED' };
  if (Date.now() / 1000 - authDate > maxAgeSeconds) return { ok: false, reason: 'EXPIRED' };

  const userJson = params.get('user');
  if (!userJson) return { ok: false, reason: 'MISSING_USER' };

  try {
    const user = JSON.parse(userJson) as TelegramInitDataUser;
    return { ok: true, user, authDate };
  } catch {
    return { ok: false, reason: 'MALFORMED' };
  }
}
