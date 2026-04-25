// tailwind.config.js - Naija Fither
// Extends the shared base config for ecosystem consistency

/** @type {import('tailwindcss').Config} */
const config = {
  ...baseConfig,
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
};

export default config;
