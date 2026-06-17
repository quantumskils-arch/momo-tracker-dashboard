/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        counter: "#211D18",   // wooden kiosk counter — page background
        counter2: "#2B2620",  // slightly lighter counter panel
        paper: "#F4EFE3",     // receipt paper
        paperdim: "#E8E0CC",  // receipt paper, dimmer (used sections)
        ink: "#2A2420",       // ink on paper — primary text
        inkfade: "#6B6055",   // faded ink — secondary text
        marigold: "#E8A33D",  // primary accent — kiosk signage
        marigolddeep: "#C5811F",
        moneyin: "#2E8B6E",   // received / income
        moneyout: "#C2542F",  // spent / withdrawal
        line: "#BFB29A",      // hairlines on paper
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.035) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
