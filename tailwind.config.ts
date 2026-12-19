import type { Config } from "tailwindcss";
export default {
  darkMode: ["class"], content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: {
    background: "hsl(var(--background))", foreground: "hsl(var(--foreground))",
    card: "hsl(var(--card))", primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
    muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
    border: "hsl(var(--border))", input: "hsl(var(--border))", ring: "hsl(var(--primary))",
    popover: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--foreground))" },
    secondary: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--foreground))" },
    accent: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--foreground))" },
    copper: "hsl(var(--copper))", cream: "hsl(var(--cream))", success: "hsl(var(--success))"
  }, fontFamily: { serif: ['"Cormorant Garamond"', 'Georgia', 'serif'], sans: ['"DM Sans"', 'sans-serif'] }, borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 2px)", sm: "calc(var(--radius) - 4px)" } } },
  plugins: [require("tailwindcss-animate")]
} satisfies Config;
