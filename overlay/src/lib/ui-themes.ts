/** 用户可选界面风格（存 localStorage: klang-ui-theme） */
export const UI_THEME_STORAGE_KEY = "klang-ui-theme";

export const UI_THEMES = [
  {
    id: "studio",
    label: "清铜",
    description: "浅色冷灰 · 铜色强调",
    swatch: ["#ffffff", "#c4783a", "#161d2a"],
  },
  {
    id: "paper",
    label: "纸感金",
    description: "浅色暖底 · 金色强调",
    swatch: ["#faf8f5", "#e8a020", "#1c1915"],
  },
  {
    id: "crimson",
    label: "绛红",
    description: "浅色暖底 · 朱红强调",
    swatch: ["#fffaf9", "#c23b2a", "#1c1211"],
  },
  {
    id: "lab",
    label: "实验室",
    description: "深色底 · 金色强调",
    swatch: ["#0e0e16", "#f5a623", "#f0ece4"],
  },
] as const;

export type UiThemeId = (typeof UI_THEMES)[number]["id"];

export const DEFAULT_UI_THEME: UiThemeId = "studio";

export function isUiThemeId(value: string | null | undefined): value is UiThemeId {
  return UI_THEMES.some((t) => t.id === value);
}
