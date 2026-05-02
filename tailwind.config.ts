import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-green': '#546B41',
        'mid-green': '#99AD7A',
        'cream-custom': '#FFF8EC',
        'sand-custom': '#DCCCAC',
      },
    },
  },
  plugins: [],
};
export default config;