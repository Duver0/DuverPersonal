export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // Los valores de color viven en src/styles/tokens.css.
      fontFamily: {
        display: ['Bodoni Moda', 'Bodoni Moda Fallback', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        ground: 'var(--ground)', // campo por defecto: papel prensa
        surface: 'var(--surface)', // un escalón más profundo: filetes, barras, muro
        ink: 'var(--ink)', // tinta plena
        muted: 'var(--muted)', // tinta apagada (pies, créditos, folios)
        field: {
          DEFAULT: 'var(--field)', // campo volteado (Disciplinas, Placa final)
          ink: 'var(--field-ink)',
          muted: 'var(--field-muted)',
        },
        accent: {
          DEFAULT: 'var(--accent)', // latón: SÓLO relleno de UI
          ink: 'var(--accent-ink)', // tinta sobre latón
        },
      },
    },
  },
  plugins: [],
};
