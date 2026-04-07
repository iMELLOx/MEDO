/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#070b14',
        shell: '#0c1220',
        panel: '#10192b',
        panelStrong: '#16233c',
        line: '#233556',
        cyan: '#72dcff',
        cyanBright: '#00d2ff',
        violet: '#b37dff',
        mint: '#8eff71',
        textSoft: '#93a7c6',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 0 1px rgba(114,220,255,0.15), 0 0 24px rgba(0,210,255,0.18)',
        violet: '0 0 30px rgba(179,125,255,0.18)',
        mint: '0 0 24px rgba(142,255,113,0.18)',
      },
      backgroundImage: {
        grid:
          'linear-gradient(rgba(114,220,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(114,220,255,0.08) 1px, transparent 1px)',
      },
      animation: {
        pulseLine: 'pulseLine 2.5s ease-in-out infinite',
        scan: 'scan 4s linear infinite',
      },
      keyframes: {
        pulseLine: {
          '0%, 100%': { opacity: '0.35', transform: 'scaleX(0.8)' },
          '50%': { opacity: '1', transform: 'scaleX(1)' },
        },
        scan: {
          '0%': { transform: 'translateY(-10%)' },
          '100%': { transform: 'translateY(105%)' },
        },
      },
    },
  },
  plugins: [],
};
