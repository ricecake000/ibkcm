export const languages = ['en', 'ko', 'my'] as const
export type Lang = (typeof languages)[number]
export const tr = (en: string, ko: string, my: string) => ({ en, ko, my })
export type Localized = ReturnType<typeof tr>
