"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import {
  DEFAULT_UI_THEME,
  UI_THEMES,
  UI_THEME_STORAGE_KEY,
  isUiThemeId,
  type UiThemeId,
} from "@/lib/ui-themes";

function applyTheme(id: UiThemeId) {
  document.documentElement.setAttribute("data-theme", id);
  try {
    localStorage.setItem(UI_THEME_STORAGE_KEY, id);
  } catch {
    /* ignore */
  }
}

function readTheme(): UiThemeId {
  if (typeof document !== "undefined") {
    const fromDom = document.documentElement.getAttribute("data-theme");
    if (isUiThemeId(fromDom)) return fromDom;
  }
  try {
    const stored = localStorage.getItem(UI_THEME_STORAGE_KEY);
    if (isUiThemeId(stored)) return stored;
  } catch {
    /* ignore */
  }
  return DEFAULT_UI_THEME;
}

function SwatchStrip({ colors, size = "md" }: { colors: readonly string[]; size?: "sm" | "md" }) {
  const box = size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5";
  return (
    <span className="flex shrink-0 -space-x-1">
      {colors.map((color) => (
        <span
          key={color}
          className={`${box} rounded-full border border-swatch-ring shadow-sm`}
          style={{ background: color }}
        />
      ))}
    </span>
  );
}

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<UiThemeId>(DEFAULT_UI_THEME);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTheme(readTheme());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const select = (id: UiThemeId) => {
    setTheme(id);
    applyTheme(id);
    setOpen(false);
  };

  const current = UI_THEMES.find((t) => t.id === theme) ?? UI_THEMES[0];

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-muted transition-colors hover:bg-brand-50 hover:text-foreground"
        aria-label="切换风格"
        aria-expanded={open}
        title="切换风格"
      >
        <SwatchStrip colors={current.swatch} />
        <span className="hidden text-xs font-medium sm:inline">{current.label}</span>
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-xl border border-brand-100 bg-card py-1 shadow-lg">
          <p className="px-3 py-2 text-[0.65rem] font-bold tracking-[0.12em] text-muted uppercase">
            界面风格
          </p>
          {UI_THEMES.map((item) => {
            const active = item.id === theme;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => select(item.id)}
                className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-brand-50 ${
                  active ? "bg-brand-50" : ""
                }`}
              >
                <SwatchStrip colors={item.swatch} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-foreground">{item.label}</span>
                  <span className="block text-xs text-muted">{item.description}</span>
                </span>
                {active && <Check className="h-4 w-4 shrink-0 text-accent-600" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
