"use client";

import { useEffect, useRef, useState } from "react";
import { HiColorSwatch, HiX } from "react-icons/hi";
import { themes, DEFAULT_THEME, THEME_STORAGE_KEY, themeLabels } from "./themes";

export function applyTheme(themeId) {
  document.documentElement.setAttribute("data-theme", themeId);
}

export function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState(DEFAULT_THEME);
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem(THEME_STORAGE_KEY) || DEFAULT_THEME;
    setActiveTheme(saved);
    applyTheme(saved);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event) => {
      if (panelRef.current?.contains(event.target)) return;
      setOpen(false);
    };

    const onEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  const selectTheme = (themeId) => {
    setActiveTheme(themeId);
    applyTheme(themeId);
    localStorage.setItem(THEME_STORAGE_KEY, themeId);
    setOpen(false);
  };

  if (!mounted) {
    return (
      <div className="theme-switcher-root">
        <button
          type="button"
          className="theme-toggle-btn liquid-glass theme-toggle-hit rounded-xl"
          aria-label="تغییر تم"
        >
          <HiColorSwatch className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <div className="theme-switcher-root" ref={panelRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="theme-toggle-btn liquid-glass theme-toggle-hit rounded-xl transition-transform hover:scale-[1.04] active:scale-[0.96]"
        aria-label="تغییر تم"
        aria-expanded={open}
        aria-haspopup="true"
      >
        {open ? <HiX className="w-5 h-5" aria-hidden="true" /> : <HiColorSwatch className="w-5 h-5" aria-hidden="true" />}
      </button>

      {open && (
        <div
          className="theme-panel liquid-glass-strong absolute top-full left-0 mt-2 p-3 rounded-2xl theme-panel-enter"
          role="dialog"
          aria-label="انتخاب تم"
        >
          <div className="grid grid-cols-3 gap-1">
            {themes.map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => selectTheme(theme.id)}
                className="theme-swatch-hit rounded-xl flex items-center justify-center"
                aria-label={`تم ${themeLabels[theme.id]}`}
                aria-pressed={activeTheme === theme.id}
              >
                <span
                  className={`theme-swatch w-7 h-7 rounded-full ${
                    activeTheme === theme.id ? "theme-swatch-active" : ""
                  }`}
                  style={{ background: theme.preview }}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
