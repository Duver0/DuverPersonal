/** Fotos históricas y sus créditos (tratadas en duotono, WebP). */
import sanJuan640 from '../assets/archivo/calle-san-juan-1930-640.webp';
import sanJuan1280 from '../assets/archivo/calle-san-juan-1930-1280.webp';
import sanJuan1920 from '../assets/archivo/calle-san-juan-1930-1920.webp';
import catedral640 from '../assets/archivo/catedral-medellin-1930-640.webp';
import catedral1280 from '../assets/archivo/catedral-medellin-1930-1280.webp';
import catedral1920 from '../assets/archivo/catedral-medellin-1930-1920.webp';
import banco640 from '../assets/archivo/banco-republicano-1930-640.webp';
import banco1280 from '../assets/archivo/banco-republicano-1930-1280.webp';
import banco1920 from '../assets/archivo/banco-republicano-1930-1920.webp';
import riachuelo1280 from '../assets/archivo/riachuelo-santa-elena-1930-1280.webp';
import riachuelo1920 from '../assets/archivo/riachuelo-santa-elena-1930-1920.webp';
import cajon320 from '../assets/archivo/cajon-fichero-1930-320.webp';
import cajon640 from '../assets/archivo/cajon-fichero-1930-640.webp';

const PD = 'https://creativecommons.org/publicdomain/mark/1.0/';
const COMMONS = 'https://commons.wikimedia.org/wiki/File:';

const MARCO_INICIO = '(min-width: 768px) 46vw, 78vw';
const MARCO_BANDA = '100vw';

const creditos = (titulo, autor, archivo) => ({
  title: titulo,
  author: autor,
  license: 'dominio público',
  licenseUrl: PD,
  page: `${COMMONS}${archivo}`,
  via: 'Wikimedia Commons',
});

export const INICIO_FOTOS = [
  {
    id: 'calle-san-juan-1930',
    src: sanJuan1920,
    srcSet: `${sanJuan640} 640w, ${sanJuan1280} 1280w, ${sanJuan1920} 1920w`,
    sizes: MARCO_INICIO,
    width: 1920,
    height: 1226,
    objectPosition: '50% 34%',
    alt: 'Calle de San Juan, Medellín, 1930: el tranvía y los transeúntes entre las fachadas.',
    credit: creditos(
      'Calle de San Juan. Medellín, 1930',
      'Gonzalo Escovar Gaviria',
      'Calle_de_San_Juan._Medell%C3%ADn,_1930.jpg',
    ),
  },
  {
    id: 'catedral-medellin-1930',
    src: catedral1920,
    srcSet: `${catedral640} 640w, ${catedral1280} 1280w, ${catedral1920} 1920w`,
    sizes: MARCO_INICIO,
    width: 1920,
    height: 1213,
    objectPosition: '50% 38%',
    alt: 'Catedral de Medellín, 1930: la fachada y las torres desde la plaza.',
    credit: creditos(
      'Catedral de Medellin 1930 - Benjamín de la Calle Muñoz (1869-1934)',
      'Benjamín de la Calle Muñoz',
      'Catedral_de_Medellin_1930_-_Benjam%C3%ADn_de_la_Calle_Mu%C3%B1oz_(1869-1934).jpg',
    ),
  },
  {
    id: 'banco-republicano-1930',
    src: banco1920,
    srcSet: `${banco640} 640w, ${banco1280} 1280w, ${banco1920} 1920w`,
    sizes: MARCO_INICIO,
    width: 1920,
    height: 1227,
    objectPosition: '50% 40%',
    alt: 'Banco Republicano del Parque Berrío, Medellín, 1930: la fachada con el arco de entrada.',
    credit: creditos(
      'Banco Republicano del Parque Berrío. Medellín, 1930',
      'Studio of Gonzalo Escovar Gaviria',
      'Banco_Republicano_del_Parque_Berr%C3%ADo._Medell%C3%ADn,_1930.jpg',
    ),
  },
];

export const LEYENDA_INICIO = {
  place: 'Medellín, 1930',
  authors: 'Gonzalo Escovar Gaviria y Benjamín de la Calle Muñoz',
  via: 'Wikimedia Commons',
  href: 'https://commons.wikimedia.org/',
};

export const PROLOGO_FOTO = {
  id: 'riachuelo-santa-elena-1930',
  src: riachuelo1920,
  srcSet: `${riachuelo1280} 1280w, ${riachuelo1920} 1920w`,
  sizes: MARCO_BANDA,
  width: 1920,
  height: 823,
  objectPosition: '50% 100%',
  alt: 'Riachuelo Santa Elena, avenida Derecha, Medellín, 1930: la quebrada entre las márgenes arboladas.',
  credit: creditos(
    'Riachuelo Santa Elena. Av. Derecha. Medellín, 1930',
    'Gonzalo Escovar Gaviria',
    'Riachuelo_Santa_Elena._Av._Derecha._Medell%C3%ADn,_1930.jpg',
  ),
};

export const CIFRAS_INSERTO = {
  id: 'cajon-fichero-1930',
  src: cajon640,
  srcSet: `${cajon320} 320w, ${cajon640} 640w`,
  sizes: '(min-width: 768px) 200px, 45vw',
  width: 640,
  height: 427,
  objectPosition: '50% 50%',
  alt: 'Cajón abierto de un fichero de biblioteca, con las tarjetas mecanografiadas a la vista.',
  credit: creditos(
    'Copyright Card Catalog Drawer',
    'Michael Holley Swtpc6800',
    'Copyright_Card_Catalog_Drawer.jpg',
  ),
};

export const ARCHIVO = {
  inicio: INICIO_FOTOS,
  prologo: PROLOGO_FOTO,
  cifras: CIFRAS_INSERTO,
};
