/** Portada: nombre, fotos de archivo en crossfade y acciones principales. */
import { useEffect, useRef } from 'react';
import { CONTACTO, CTA_PRINCIPAL, HERO_PROFILE } from '../content/profile.js';
import { INICIO_FOTOS, LEYENDA_INICIO } from '../content/archivo.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { Menu } from '../components/layout/Menu.jsx';
import { Action, Body, Monument, Nano, Reveal, Section } from '../components/ui/index.js';

const Inicio = () => {
  const reduced = useReducedMotion();
  const marcoRef = useRef(null);
  const [principal] = INICIO_FOTOS;
  const fotos = reduced ? [principal] : INICIO_FOTOS;

  useEffect(() => {
    const nodo = marcoRef.current;
    if (!nodo) return undefined;
    const alCambiar = () => nodo.classList.toggle('is-pausado', document.hidden);
    document.addEventListener('visibilitychange', alCambiar);
    alCambiar();
    return () => document.removeEventListener('visibilitychange', alCambiar);
  }, []);

  return (
    <Section
      id="inicio"
      tone="ground"
      rhythm="none"
      labelledBy="inicio-nombre"
      className="flex min-h-[100svh] flex-col"
    >
      <header className="relative z-20 flex h-[52px] items-center justify-between gap-6 px-[var(--pad-x)]">
        <Reveal step={0}>
          <Nano as="span" className="text-muted">
            {HERO_PROFILE.name}
          </Nano>
        </Reveal>
        <Reveal step={0}>
          <Menu />
        </Reveal>
      </header>

      <div className="relative mx-auto flex w-full max-w-[1920px] flex-1 flex-col lg:grid lg:grid-cols-12 lg:gap-0 lg:pl-[var(--pad-x)]">
        <Reveal
          step={2}
          className="marco relative order-2 mx-[var(--pad-x)] mt-3 min-h-[240px] flex-1 lg:order-none lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:m-0 lg:h-[calc(100svh-52px)] lg:w-full lg:flex-none"
        >
          <div ref={marcoRef} className="absolute inset-0">
            {fotos.map((foto, i) => (
              <img
                key={foto.id}
                src={foto.src}
                srcSet={foto.srcSet}
                sizes={foto.sizes}
                width={foto.width}
                height={foto.height}
                alt={foto.alt}
                className="foto-turno absolute inset-0 h-full w-full object-cover"
                style={{
                  objectPosition: foto.objectPosition,
                  /* 7 s entre fotos; -3.8 s para arrancar ya visible. */
                  animationDelay: `${i * 7 - 3.8}s`,
                }}
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchpriority={i === 0 ? 'high' : undefined}
                decoding="async"
              />
            ))}
          </div>
        </Reveal>

        <Reveal
          step={0}
          className="order-1 pt-2 text-center lg:order-none lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-start lg:text-left"
        >
          <Monument id="inicio-nombre" className="monumento-asienta monumento-portada">
            {HERO_PROFILE.name.split(' ').map((parte) => (
              <span key={parte} className="block">
                {parte}
              </span>
            ))}
          </Monument>
        </Reveal>

        <Reveal
          step={1}
          className="order-3 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 px-[var(--pad-x)] pb-6 pt-5 lg:absolute lg:bottom-8 lg:left-[var(--pad-x)] lg:right-[41.6667%] lg:z-10 lg:order-none lg:p-0"
        >
          <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
            <Body className="max-w-[26ch]">{HERO_PROFILE.headline}</Body>
            <Action href={CTA_PRINCIPAL.href} variant="solid" icon="arrowUpRight">
              {CTA_PRINCIPAL.label}
            </Action>
            <div className="flex gap-x-6">
              <Action href="#archivo" className="!min-h-[44px]">Ver proyectos</Action>
              <Action href={CONTACTO.cv} className="!min-h-[44px]">Descargar CV</Action>
            </div>
          </div>
          <Nano className="max-w-[36ch] pr-[60px] text-muted lg:pr-0">
            Archivo · {LEYENDA_INICIO.place} · {LEYENDA_INICIO.authors} ·{' '}
            <a href={LEYENDA_INICIO.href} target="_blank" rel="noreferrer" className="u-link">
              {LEYENDA_INICIO.via}
            </a>
          </Nano>
        </Reveal>
      </div>
    </Section>
  );
};

export default Inicio;
