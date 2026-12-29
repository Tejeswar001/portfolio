"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Check } from "lucide-react";
import { themes } from "@/lib/themes";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

function Swatches({ colors }: { colors: readonly string[] }) {
  return (
    <span className="flex -space-x-1" aria-hidden="true">
      {colors.map((c, i) => (
        <span
          key={i}
          className="block h-4 w-4 rounded-full border border-foreground/25"
          style={{ background: c }}
        />
      ))}
    </span>
  );
}

export function ThemePicker() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const current = themes.find((t) => t.id === (mounted ? theme : "light"));

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={`Theme: ${current?.label ?? "Light"}. Change theme`}
          className="flex items-center gap-2 border border-border rounded-sm py-1 pl-2 pr-3 text-sm hover:border-foreground/50"
        >
          <Swatches colors={current?.swatches ?? themes[0].swatches} />
          <span className="hidden sm:inline">{current?.label}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-64 p-1 max-h-[70vh] overflow-y-auto"
      >
        <div role="radiogroup" aria-label="Theme">
          {themes.map((t) => {
            const selected = t.id === current?.id;
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setTheme(t.id)}
                className="flex w-full items-center justify-between gap-3 rounded-sm px-2 py-2 text-left text-sm hover:bg-secondary"
              >
                <span className="flex items-center gap-3">
                  <Swatches colors={t.swatches} />
                  {t.label}
                </span>
                {selected && <Check className="h-4 w-4" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
