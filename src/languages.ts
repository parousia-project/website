export interface Language {
  code: string;
  /** The language's own name, as the extension's language picker spells it. */
  name: string;
  rtl?: boolean;
}

/**
 * The extension's languages (LANGUAGE_NAMES in browser/src/core/i18n.ts in the Parousia
 * repository). Spanish and Portuguese each have two regional versions there; they count once here.
 *
 * Three rows for the landing page, mixed so neighbours differ in script and length.
 */
export const LANGUAGE_ROWS: readonly (readonly Language[])[] = [
  [
    { code: "en", name: "English" },
    { code: "ja", name: "日本語" },
    { code: "de", name: "Deutsch" },
    { code: "ar", name: "العربية", rtl: true },
    { code: "sv", name: "Svenska" },
    { code: "el", name: "Ελληνικά" },
    { code: "pl", name: "Polski" },
    { code: "ko", name: "한국어" },
  ],
  [
    { code: "es", name: "Español" },
    { code: "ru", name: "Русский" },
    { code: "fr", name: "Français" },
    { code: "am", name: "አማርኛ" },
    { code: "nl", name: "Nederlands" },
    { code: "zh", name: "中文" },
    { code: "sl", name: "Slovenščina" },
    { code: "lv", name: "Latviešu" },
  ],
  [
    { code: "pt", name: "Português" },
    { code: "tr", name: "Türkçe" },
    { code: "ro", name: "Română" },
    { code: "fa", name: "فارسی", rtl: true },
    { code: "ca", name: "Català" },
    { code: "sw", name: "Kiswahili" },
    { code: "et", name: "Eesti" },
    { code: "lt", name: "Lietuvių" },
  ],
];

export const LANGUAGES: readonly Language[] = LANGUAGE_ROWS.flat();
