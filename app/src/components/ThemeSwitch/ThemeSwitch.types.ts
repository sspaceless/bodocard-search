import type { themeOptions } from './ThemeSwitch.const';

export type ThemeMode = (typeof themeOptions)[number]['value'];
