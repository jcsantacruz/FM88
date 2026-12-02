import { RadioStationConfig } from '../types/radio';

export const FM88_ASSETS = {
  logo: '/assets/aistudio/_emby_La_88_b_077eedfd.png',
  logoCentralWhite: '/assets/aistudio/fm88_logo_central_white.png',
  logoColor: '/assets/aistudio/_emby_La_88_b_077eedfd.png',
  coverAlbum: '/assets/aistudio/_emby_La_88_b_077eedfd.png',
  bannerCollage: '/assets/aistudio/_emby_La_88_b_077eedfd.png',
  heroBanner: '/assets/aistudio/_emby_La_88_b_077eedfd.png',
  hostCamino: '/assets/aistudio/Camino_al_labuero_598daec7.png',
  hostManana: '/assets/aistudio/La_ma_an_tropical_c3548d21.png',
};

export const CUPIDO_ASSETS = FM88_ASSETS;

export const RADIO_CONFIG: RadioStationConfig = {
  name: 'FM88 · Somos 88.3 FM',
  slogan: 'LA PRIMERA SIEMPRE',
  description:
    'Radio Ñemby 88.3 FM (FM88). Música Tropical y Cachaca en transmisión desde 1993.',
  city: '',
  country: '',
  website: 'https://radionemby883.com',
  casterUrl: 'https://radio.free-shoutcast.com/site/91965',
  phone: '+595 981 883 900',
  whatsappNumber: '595981883900',
  whatsappFormatted: '+595 981 883 900',
  social: {
    facebook: 'https://www.facebook.com/radionemby883',
    instagram: 'https://www.instagram.com/somos88.3',
    tiktok: 'https://www.tiktok.com/@somos88.3fm',
    whatsapp: 'https://wa.me/595981883900',
    website: 'https://radionemby883.com',
  },
  apkDownloadUrl: 'https://github.com/jcsantacruz/App/releases/tag/FM88APK',
  defaultStreamUrl: 'https://s3.free-shoutcast.com/stream/18004',
  backupStreams: [
    {
      id: 'stream-fm88-main',
      name: 'FM88 · Somos 88.3 FM (Señal Oficial HD)',
      url: 'https://s3.free-shoutcast.com/stream/18004',
      bitrate: '128 kbps MP3',
      format: 'Shoutcast DNAS · HTTPS Directo',
      description:
        'Transmisión oficial en directo de Radio Ñemby 88.3 FM (FM88) en alta definición sobre HTTPS seguro.',
    },
    {
      id: 'stream-fm88-backup',
      name: 'Señal de Respaldo FM88',
      url: 'https://usa3.fastcast4u.com/proxy/fm88/stream',
      bitrate: '96 kbps MP3',
      format: 'Audio Estéreo',
      description:
        'Señal alternativa de contingencia para transmisión continua las 24 horas.',
    },
  ],
  programs: [
    {
      id: 'prog-camino-al-laburo',
      title: 'Camino al Laburo',
      host: 'Antonio Javier y Hugo Alejandro',
      timeSlot: '06:00 a 09:00 · Lunes a Viernes',
      startHour: 6,
      endHour: 9,
      days: 'Lunes a Viernes',
      description:
        'Arranca la jornada con toda la energía tropical, información local, buena onda y los clásicos de cachaca que acompañan tu camino al trabajo.',
      image: FM88_ASSETS.hostCamino,
      tags: ['Tropical', 'Cachaca', 'Mañana'],
      statusCategory: 'Primera Mañana',
      highlightText: 'Con Antonio Javier y Hugo Alejandro',
      isWeekend: false,
    },
    {
      id: 'prog-manana-tropical',
      title: 'La Mañana Tropical',
      host: 'Osmar Suárez',
      timeSlot: '09:00 a 12:00 · Lunes a Viernes',
      startHour: 9,
      endHour: 12,
      days: 'Lunes a Viernes',
      description:
        'El ritmo que enciende la media mañana en Paraguay. Éxitos tropicales, cachaca de colección, saludos en vivo y tus pedidos directos al WhatsApp de cabina.',
      image: FM88_ASSETS.hostManana,
      tags: ['Cachaca', 'Pedidos', 'En Vivo'],
      statusCategory: 'Media Mañana',
      highlightText: 'Con Osmar Suárez',
      isWeekend: false,
    },
  ],
  news: [],
};
