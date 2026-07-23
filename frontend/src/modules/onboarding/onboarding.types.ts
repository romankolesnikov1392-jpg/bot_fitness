export const GENDERS = ['male', 'female'] as const;
export type Gender = (typeof GENDERS)[number];

export const LOCATION_PREFS = ['gym', 'home', 'street'] as const;
export type LocationPref = (typeof LOCATION_PREFS)[number];
