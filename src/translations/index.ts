import { en } from "./en";
import { sl } from "./sl";

export const translations = { en, sl };

export type Locale = keyof typeof translations;
