import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";

const ThemeContext = createContext(undefined);

export function ThemeProvider({ children, defaultTheme = "light", switchable = false }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined" && switchable) {
      const stored = localStorage.getItem("theme");
      if (stored === "dark" || stored === "light") return stored;
    }
    return defaultTheme;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
    if (switchable && typeof window !== "undefined") {
      localStorage.setItem("theme", theme);
    }
  }, [theme, switchable]);

  const toggleTheme = useCallback(() => {
    if (switchable) {
      setTheme((previous) => (previous === "light" ? "dark" : "light"));
    }
  }, [switchable]);

  const value = useMemo(() => ({
    theme,
    toggleTheme,
    switchable,
    isDark: theme === "dark",
    isLight: theme === "light"
  }), [theme, toggleTheme, switchable]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}