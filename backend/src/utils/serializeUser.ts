import type { User } from '@prisma/client';

export interface UserDto {
  id: string;
  telegramId: string;
  gender: string;
  height: number;
  locationPref: string;
  currentStreak: number;
  createdAt: string;
}

/** Prisma's `telegramId` is a native bigint, which JSON.stringify cannot serialize directly. */
export function serializeUser(user: User): UserDto {
  return {
    id: user.id,
    telegramId: user.telegramId.toString(),
    gender: user.gender,
    height: user.height,
    locationPref: user.locationPref,
    currentStreak: user.currentStreak,
    createdAt: user.createdAt.toISOString(),
  };
}
