"use client";

import { useEffect, useState } from "react";
import {
  ThemeProvider,
  createTheme,
  initializeIcons,
  type PartialTheme,
} from "@fluentui/react";

initializeIcons();

const lightTheme: PartialTheme = createTheme({
  palette: {
    themePrimary: "#0078d4",
    themeLighterAlt: "#eff6fc",
    themeLighter: "#deecf9",
    themeLight: "#c7e0f4",
    themeTertiary: "#71afe5",
    themeSecondary: "#2b88d8",
    themeDarkAlt: "#106ebe",
    themeDark: "#005a9e",
    themeDarker: "#004578",
  },
});

export function FluentProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div suppressHydrationWarning />;
  }

  return <ThemeProvider theme={lightTheme}>{children}</ThemeProvider>;
}
