const RAW_BASE = import.meta.env.BASE_URL || '/';
export const BASE_PATH = RAW_BASE.endsWith('/') ? RAW_BASE : `${RAW_BASE}/`;

export function withBase(path: string): string {
  const clean = path.replace(/^\/+/, '');
  return `${BASE_PATH}${clean}`;
}

export interface NavItem {
  num: string;
  label: string;
  href: string;
  description: string;
  icon: string;
}

export interface RiverStop {
  id: string;
  posLabel: string;
  badge: string;
  title: string;
  description: string;
  desktopImageSide: 'left' | 'right';
  image: string;
  imageAlt: string;
  accentColor: 'earthy' | 'jungle' | 'golden' | 'amber' | 'crimson';
  meta?: string[];
}

export interface PartnerHighlight {
  name: string;
  scale: string;
  scopeType: 'nasional' | 'provinsi' | 'kabupaten';
  details?: string;
  areas?: string[];
}

export const BRAND = {
  name: 'CROCKI INDONESIA',
  subBrand: 'Edukasi Kreativitas Anak',
  slogan: 'Bermain, belajar, berekspresi dan berpetualang.',
  foundedDate: '3 Oktober 2020',
  city: 'Bandung, Jawa Barat',
  founders: ['Agung Nugroho, S.Sn.', 'Banny Agam Mulyono, S.Sn.'],
  youtubeVideoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
};

export const NAV_ITEMS: NavItem[] = [
  {
    num: '01',
    label: 'Home',
    href: withBase('#home'),
    description: 'Pintu masuk dunia Crocki',
    icon: 'home',
  },
  {
    num: '02',
    label: 'Explore Crocki',
    href: withBase('#tentang-kami'),
    description: 'Sejarah, karakter, dan cerita Crocki',
    icon: 'compass',
  },
  {
    num: '03',
    label: 'Activities',
    href: withBase('#kegiatan-crocki'),
    description: 'Dokumentasi 6 program kegiatan anak',
    icon: 'palette',
  },
  {
    num: '04',
    label: 'Crocki Experience',
    href: withBase('#rekam-jejak'),
    description: 'Rekam jejak kerja sama & instansi',
    icon: 'award',
  },
  {
    num: '05',
    label: 'Crocki Community',
    href: withBase('#komunitas'),
    description: 'Sekolah, guru, dan orang tua',
    icon: 'users',
  },
  {
    num: '06',
    label: 'Crocki Store',
    href: withBase('store'),
    description: 'Produk & perlengkapan edukasi (Coming Soon)',
    icon: 'shopping-bag',
  },
];

export const RIVER_STOPS: RiverStop[] = [
  {
    id: 'tentang-kami',
    posLabel: 'Pos 0',
    badge: 'Explore Crocki',
    title: 'Tentang CROCKI INDONESIA',
    description:
      'CROCKI INDONESIA berdiri di Bandung, Jawa Barat pada 3 Oktober 2020, didirikan oleh Agung Nugroho, S.Sn. dan Banny Agam Mulyono, S.Sn. Berawal dari masa awal pandemi Covid-19 untuk memicu kreativitas anak saat pembelajaran daring (online), Crocki Indonesia menghadirkan kertas lipat berkonsep dan bertema sesuai kurikulum sekolah yang dilengkapi dengan tutorial di YouTube.',
    desktopImageSide: 'right',
    image: withBase('assets/images/tentang-crocki.webp'),
    imageAlt: 'Awal berdiri Crocki Indonesia di Bandung dengan media kertas lipat dan tutorial kreatif',
    accentColor: 'earthy',
    meta: ['Bandung, Jawa Barat', 'Berdiri 3 Oktober 2020', 'Tutorial YouTube'],
  },
  {
    id: 'kertas-kreatif',
    posLabel: 'Pos 1',
    badge: 'Activities',
    title: '1. Crocki Kertas Kreatif',
    description:
      'Program unggulan berupa media kertas lipat berkonsep dan bertema sesuai kurikulum sekolah untuk melatih motorik halus serta daya imajinasi anak, lengkap dengan panduan video tutorial.',
    desktopImageSide: 'left',
    image: withBase('assets/images/kegiatan-kertas-kreatif.webp'),
    imageAlt: 'Kegiatan Kertas Kreatif anak melipat pola bertema safari bersama guru',
    accentColor: 'jungle',
    meta: ['Sesuai Kurikulum Sekolah', 'Motorik Halus', 'Video Tutorial'],
  },
  {
    id: 'kreativitas',
    posLabel: 'Pos 2',
    badge: 'Activities',
    title: '2. Crocki Kreativitas',
    description:
      'Sesi eksplorasi seni dan kerajinan tangan interaktif yang mendorong anak-anak untuk berani berekspresi, berkarya, dan menciptakan ide-ide baru secara menyenangkan.',
    desktopImageSide: 'right',
    image: withBase('assets/images/kegiatan-kreativitas.webp'),
    imageAlt: 'Anak-anak bereksplorasi seni lukis dan kerajinan tangan bersama Crocki Indonesia',
    accentColor: 'golden',
    meta: ['Eksplorasi Seni', 'Kerajinan Tangan', 'Ekspresi Bebas'],
  },
  {
    id: 'ketangkasan',
    posLabel: 'Pos 3',
    badge: 'Activities',
    title: '3. Crocki Ketangkasan',
    description:
      'Aktivitas fisik dan permainan luar ruang (outbound/ketangkasan) yang seru untuk melatih keberanian, kerja sama tim, keseimbangan, dan semangat berpetualang anak.',
    desktopImageSide: 'left',
    image: withBase('assets/images/kegiatan-ketangkasan.webp'),
    imageAlt: 'Kegiatan Ketangkasan dan permainan outbound anak di alam terbuka',
    accentColor: 'amber',
    meta: ['Permainan Luar Ruang', 'Kerja Sama Tim', 'Keseimbangan'],
  },
  {
    id: 'mural',
    posLabel: 'Pos 4',
    badge: 'Activities',
    title: '4. Crocki Mural',
    description:
      'Kegiatan melukis bersama di media dinding/ruang besar untuk memperindah lingkungan sekolah sekaligus melatih kolaborasi visual dan ekspresi seni anak secara bebas.',
    desktopImageSide: 'right',
    image: withBase('assets/images/kegiatan-mural.webp'),
    imageAlt: 'Anak-anak melukis bersama secara kolaboratif dalam kegiatan seni Crocki Indonesia',
    accentColor: 'crimson',
    meta: ['Melukis Dinding Sekolah', 'Kolaborasi Visual', 'Seni Ruang Besar'],
  },
  {
    id: 'bermain-di-alam',
    posLabel: 'Pos 5',
    badge: 'Crocki Playground',
    title: '5. Bermain di Alam',
    description:
      'Petualangan seru di alam terbuka seperti berkemah di hutan pinus, mengenal lingkungan sekitar, serta membangun kemandirian dan kebersamaan anak-anak di luar ruang kelas.',
    desktopImageSide: 'left',
    image: withBase('assets/images/kegiatan-bermain-di-alam.webp'),
    imageAlt: 'Anak-anak berkumpul di sekitar tenda perkemahan dalam kegiatan Bermain di Alam bersama Crocki Indonesia',
    accentColor: 'jungle',
    meta: ['Petualangan Alam Terbuka', 'Perkemahan Anak', 'Kemandirian'],
  },
  {
    id: 'bermain-sama-hewan',
    posLabel: 'Pos 6',
    badge: 'Explore Crocki',
    title: '6. Bermain Sama Hewan',
    description:
      'Sesi interaksi edukatif secara langsung dan aman bersama satwa ramah anak untuk menumbuhkan rasa berani, empati, serta kecintaan anak terhadap makhluk hidup sejak dini.',
    desktopImageSide: 'right',
    image: withBase('assets/images/kegiatan-bermain-hewan.webp'),
    imageAlt: 'Anak tersenyum ceria berinteraksi langsung dengan satwa ramah anak dalam kegiatan Bermain Sama Hewan Crocki Indonesia',
    accentColor: 'golden',
    meta: ['Interaksi Satwa Aman', 'Melatih Keberanian', 'Cinta Satwa'],
  },
];

export const PARTNER_HIGHLIGHTS: PartnerHighlight[] = [
  {
    name: 'IGRA NASIONAL',
    scale: 'Skala Nasional',
    scopeType: 'nasional',
    details: 'Kolaborasi edukasi kreativitas anak bersama Ikatan Guru Raudhatul Athfal tingkat Nasional.',
  },
  {
    name: 'IGTKI PGRI PROVINSI JAWA TIMUR',
    scale: 'Skala Provinsi',
    scopeType: 'provinsi',
    details: 'Kemitraan kegiatan kreativitas bersama Ikatan Guru Taman Kanak-Kanak Indonesia PGRI Provinsi Jawa Timur.',
  },
  {
    name: 'HIMPAUDI PROVINSI JAWA BARAT',
    scale: 'Skala Provinsi',
    scopeType: 'provinsi',
    details: 'Sinergi pengembangan kreativitas pendidik dan anak usia dini bersama HIMPAUDI Provinsi Jawa Barat.',
  },
  {
    name: 'IGRA KABUPATEN BANDUNG',
    scale: '10 Kecamatan',
    scopeType: 'kabupaten',
    details: 'Pelaksanaan program kreativitas di sepuluh wilayah kecamatan Kabupaten Bandung.',
    areas: [
      'Cileunyi',
      'Rancaekek',
      'Nagreg',
      'Cicalengka',
      'Bojongsoang',
      'Ciparay',
      'Cikancung',
      'Majalaya',
      'Baleendah',
      'Kertasari',
    ],
  },
  {
    name: 'LPPTKA BKPRMI KABUPATEN BANDUNG',
    scale: '5 Korwil',
    scopeType: 'kabupaten',
    details: 'Kegiatan bersama lima Koordinator Wilayah LPPTKA BKPRMI Kabupaten Bandung.',
    areas: ['Majalaya', 'Ciparay', 'Cicalengka', 'Soreang', 'Pangalengan'],
  },
];

export const ADDITIONAL_PARTNERS = {
  organizations: [
    'IGTKI PGRI Kab. Bandung (3 Kecamatan)',
    'IGRA Kota Cimahi',
    'IGRA Kota Sukabumi',
    'HIMPAUDI Kota Bandung',
    'HIMPAUDI Kab. Bandung (4 Kecamatan)',
  ],
  schools: [
    "SMP Ar Rafi' Drajat",
    "SD Ar Rafi'",
    'MI Fizhyan Al Falah',
    'SD Darul Ilmi Bandung',
  ],
};

