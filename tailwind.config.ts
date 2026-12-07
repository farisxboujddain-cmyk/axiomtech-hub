import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { 50:"#eef4fb",100:"#d9e6f5",200:"#b3cdea",300:"#84abd6",400:"#5486bc",500:"#2f67a3",600:"#1f5490",700:"#174271",800:"#122f52",900:"#0b1f3a",950:"#071528" },
        accent: { DEFAULT:"#2563eb", soft:"#dbeafe" },
      },
      fontFamily: { sans: ["Inter","ui-sans-system","system-ui","Segoe UI","Roboto","sans-serif"], display: ["Inter","ui-sans-system","system-ui","sans-serif"] },
      boxShadow: { card: "0 1px 2px rgba(11,31,58,.06), 0 8px 24px -12px rgba(11,31,58,.18)", lift: "0 12px 32px -12px rgba(11,31,58,.28)" },
    },
  },
  plugins: [],
};
export default config;
