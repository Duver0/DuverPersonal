/** La página completa: navegación, secciones en orden y pie. */
import { useEffect } from 'react';
import { BarraCompacta } from './components/layout/BarraCompacta.jsx';
import { IndiceLateral } from './components/layout/IndiceLateral.jsx';
import ThemeToggle from './components/layout/ThemeToggle.jsx';
import Inicio from './sections/Inicio.jsx';
import Prologo from './sections/Prologo.jsx';
import Cifras from './sections/Cifras.jsx';
import Disciplinas from './sections/Disciplinas.jsx';
import Trayectoria from './sections/Trayectoria.jsx';
import Archivo from './sections/Archivo/Archivo.jsx';
import SobreMi from './sections/SobreMi.jsx';
import Contacto from './sections/Contacto.jsx';
import PlacaFinal from './sections/PlacaFinal.jsx';
import { useTheme } from './hooks/useTheme.js';

/* Activa las animaciones de entrada solo si hay JavaScript. */
if (typeof document !== 'undefined') document.documentElement.classList.add('js');

const App = () => {
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div className="relative">
      <div className="field-grain" aria-hidden="true" />
      <IndiceLateral />
      <BarraCompacta />
      <main className="relative z-10">
        <Inicio />
        <Prologo />
        <Cifras />
        <Disciplinas />
        <Trayectoria />
        <Archivo />
        <SobreMi />
        <Contacto />
      </main>
      <PlacaFinal />
      <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
    </div>
  );
};

export default App;
