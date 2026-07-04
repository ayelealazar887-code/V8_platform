"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const current = theme === "system" ? resolvedTheme : theme;

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() =>
        setTheme(current === "dark" ? "light" : "dark")
      }
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:hidden" />
      <Moon className="h-5 w-5 hidden dark:block" />
    </Button>
  );
}