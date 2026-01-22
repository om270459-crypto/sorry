import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // Sanctuary Whites
        "white-ice": "hsl(var(--white-ice))",
        "white-ivory": "hsl(var(--white-ivory))",
        "white-pearl": "hsl(var(--white-pearl))",
        "white-lavender": "hsl(var(--white-lavender))",
        "white-cream": "hsl(var(--white-cream))",
        "white-snow": "hsl(var(--white-snow))",
        
        // Deep Void Blacks
        "black-charcoal": "hsl(var(--black-charcoal))",
        "black-abyss": "hsl(var(--black-abyss))",
        "black-forest": "hsl(var(--black-forest))",
        "black-slate": "hsl(var(--black-slate))",
        "black-cosmic": "hsl(var(--black-cosmic))",
        "black-obsidian": "hsl(var(--black-obsidian))",
        
        // Neon Romance
        "neon-teal": {
          dark: "hsl(var(--neon-teal-dark))",
          light: "hsl(var(--neon-teal-light))",
        },
        "neon-cyan": {
          dark: "hsl(var(--neon-cyan-dark))",
          light: "hsl(var(--neon-cyan-light))",
        },
        "neon-blue": {
          dark: "hsl(var(--neon-blue-dark))",
          light: "hsl(var(--neon-blue-light))",
        },
        "neon-magenta": {
          dark: "hsl(var(--neon-magenta-dark))",
          light: "hsl(var(--neon-magenta-light))",
        },
        "neon-purple": {
          dark: "hsl(var(--neon-purple-dark))",
          light: "hsl(var(--neon-purple-light))",
        },
        "neon-navy": {
          dark: "hsl(var(--neon-navy-dark))",
          light: "hsl(var(--neon-navy-light))",
        },
        "neon-plum": {
          dark: "hsl(var(--neon-plum-dark))",
          light: "hsl(var(--neon-plum-light))",
        },
        
        // Semantic
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      fontFamily: {
        display: ["Walkway", "Cormorant Garamond", "serif"],
        body: ["Cormorant Garamond", "serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        "heart-beat": {
          "0%, 100%": { transform: "scale(1)" },
          "10%, 30%": { transform: "scale(1.1)" },
          "20%": { transform: "scale(1.2)" },
        },
        "drift": {
          "0%": { transform: "translateY(100vh) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(-100vh) rotate(720deg)", opacity: "0" },
        },
        "shimmer-slide": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "float": "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "heart-beat": "heart-beat 1.5s ease-in-out infinite",
        "drift": "drift 15s linear infinite",
        "shimmer-slide": "shimmer-slide 2s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-sanctuary": "var(--gradient-sanctuary)",
        "gradient-ocean": "var(--gradient-ocean)",
        "gradient-cosmic": "var(--gradient-cosmic)",
        "gradient-passion": "var(--gradient-passion)",
        "gradient-twilight": "var(--gradient-twilight)",
        "gradient-midnight": "var(--gradient-midnight)",
        "gradient-velvet": "var(--gradient-velvet)",
      },
      boxShadow: {
        "glow-magenta": "var(--glow-magenta)",
        "glow-cyan": "var(--glow-cyan)",
        "glow-purple": "var(--glow-purple)",
        "glow-soft": "var(--glow-soft)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
