export const themeOptions = [
  {
    value: 'system',
    label: 'Системна',
    icon: 'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm8 13v4m-4 0h8',
  },
  {
    value: 'light',
    label: 'Світла',
    icon: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42',
  },
  {
    value: 'dark',
    label: 'Темна',
    icon: 'M20.7 14.4A8.8 8.8 0 0 1 9.6 3.3a8.8 8.8 0 1 0 11.1 11.1Z',
  },
] as const;

export const themeStorageKey = 'bodocard.theme';
