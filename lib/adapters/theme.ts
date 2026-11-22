/**
 * lib/adapters/theme.ts — ThemeAdapter
 *
 * Default: campus day (sky/brick/stone) for roadmap
 */

import { createRegistry } from "./registry";

export interface ThemeTokens {
  bg: string;
  card: string;
  border: string;
  muted: string;
  accent: string;
  accentFg: string;
  success: string;
  warning: string;
  cssVars: Record<string, string>;
}

export interface ThemeAdapter {
  id: string;
  name: string;
  variant: string;
  tokens: ThemeTokens;
  twColors?: Record<string, string | Record<string, string>>;
}

const reg = createRegistry<ThemeAdapter>();
export const registerTheme = reg.registerAdapter;
export const listThemes = reg.listAdapters;
export const getTheme = reg.getAdapter;

export function getDefaultTheme(): ThemeAdapter {
  return getTheme("campus") ?? reg.listAdapters()[0]!;
}

export function themeCssVars(id?: string): Record<string, string> {
  const t = (id ? getTheme(id) : null) ?? getDefaultTheme();
  return t.tokens.cssVars;
}

const campus: ThemeAdapter = {
  id: "campus",
  name: "Night Brutalist",
  variant: "campus",
  tokens: {
    bg: "#0b0b0b",
    card: "#151515",
    border: "#3a3a3a",
    muted: "#a8a29a",
    accent: "#c6f135",
    accentFg: "#0b0b0b",
    success: "#c6f135",
    warning: "#ffd23f",
    cssVars: {
      "--physi-bg": "#0b0b0b",
      "--physi-card": "#151515",
      "--physi-border": "#3a3a3a",
      "--physi-muted": "#a8a29a",
      "--physi-accent": "#c6f135",
      "--physi-accent-fg": "#0b0b0b",
      "--physi-success": "#c6f135",
      "--physi-warning": "#ffd23f",
      "--physi-shadow": "#000000",
      "--physi-sky": "#c6f135",
      "--paper": "#0b0b0b",
      "--coral": "#ff5a3c",
    },
  },
  twColors: {
    sky: { DEFAULT: "#c6f135", 2: "#d9f76a", 3: "#0b0b0b" },
    ink: { DEFAULT: "#f4efe4", 2: "#c9c2b4" },
    stone: { DEFAULT: "#a8a29a", 2: "#78716c" },
    brick: { DEFAULT: "#ff5a3c", dark: "#c43a22" },
    forest: { DEFAULT: "#c6f135", 2: "#9fd11f" },
    phys: { bg: "#0b0b0b", card: "#151515", accent: "#c6f135" },
  },
};

registerTheme(campus);

const forest: ThemeAdapter = {
  id: "forest",
  name: "Forest Road",
  variant: "forest",
  tokens: {
    bg: "#0d3b2a",
    card: "#1a5f48",
    border: "rgba(52,211,153,0.15)",
    muted: "#a7bfb3",
    accent: "#34d399",
    accentFg: "#022c1e",
    success: "#34d399",
    warning: "#fbbf24",
    cssVars: {
      "--physi-bg": "#0d3b2a",
      "--physi-card": "#1a5f48",
      "--physi-border": "rgba(52,211,153,0.15)",
      "--physi-muted": "#a7bfb3",
      "--physi-accent": "#34d399",
      "--physi-accent-fg": "#022c1e",
      "--physi-success": "#34d399",
      "--physi-warning": "#fbbf24",
      "--physi-forest": "#0d3b2a",
      "--physi-forest-mid": "#1a5f48",
      "--physi-forest-light": "#34d399",
      "--physi-forest-2": "#143d2e",
      "--physi-shadow": "#022c1e",
      "--physi-mint": "#34d399",
      "--physi-gold": "#fbbf24",
      "--font-fredoka": "\"Fredoka\", system-ui, sans-serif",
    },
  },
  twColors: {
    physi: {
      bg: "#0d3b2a",
      card: "#1a5f48",
      border: "rgba(52,211,153,0.15)",
      accent: "#34d399",
      shadow: "#022c1e",
    },
    forest: "#0d3b2a",
  },
};

registerTheme(forest);

export function tailwindColors(): Record<string, unknown> {
  const t = getDefaultTheme();
  return (t.twColors as Record<string, unknown>) ?? {};
}

export function themeRootCss(id?: string): string {
  const vars = themeCssVars(id);
  const lines = Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`);
  return `:root {\n${lines.join("\n")}\n}`;
}