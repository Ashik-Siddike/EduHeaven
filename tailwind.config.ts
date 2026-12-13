import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // SuffixIT-inspired Light Theme Palette
        brand: {
          DEFAULT: '#0072bc',
          hover: '#005fa0',
          sky: '#3cb4f0',
          soft: '#f0f7fc',
          tint: '#f5f9fe',
        },
        ink: '#090d16',
        mute: '#334155',
        line: '#e2e8f0',
        'accent-green': '#25b787',
        'accent-amber': '#f5a623',
        'accent-violet': '#8b6cf0',
        // Legacy semantic tokens remapped to clean light theme so subpages harmonize automatically
        surface: '#ffffff',
        'surface-dim': '#f8fcff',
        'surface-bright': '#ffffff',
        'surface-container-lowest': '#f8fcff',
        'surface-container-low': '#f5f9fe',
        'surface-container': '#f0f7fc',
        'surface-container-high': '#e6f1fa',
        'surface-container-highest': '#dbeafe',
        'on-surface': '#090d16',
        'on-surface-variant': '#334155',
        outline: '#64748b',
        'outline-variant': '#e2e8f0',
        primary: '#0072bc',
        'on-primary': '#ffffff',
        secondary: '#0072bc',
        'on-secondary': '#ffffff',
        background: '#ffffff',
        'on-background': '#090d16',
      },
      fontFamily: {
        display: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
        headline: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
        title: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
        body: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
        serifAccent: ['var(--font-serif)', 'Instrument Serif', 'Georgia', 'serif'],
        mono: ['var(--font-jetbrains)', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'brand-btn': '0 12px 26px -10px rgba(0, 114, 188, 0.55)',
        'glass-header': '0 10px 34px -12px rgba(0, 114, 188, 0.22)',
        'spatial-card': '0 20px 50px -15px rgba(0, 114, 188, 0.14)',
        'soft-card': '0 10px 30px -12px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
