export interface UnitType {
  id: string;
  blok: string;
  name: string;
  category: 'Rukost Mezzanine' | 'Rumah Kost' | 'Apart Kost' | 'Ruko Komersial';
  subtitle: string;
  totalUnits: number;
  landArea: string;
  buildingArea: string;
  bedrooms: number;
  bathrooms: number;
  floors: string;
  furnished: string;
  extraFeature?: string;
  description: string;
  priceJuta: number;
  priceLabel: string;
  netProfitPerMonthJuta: number;
  netProfitLabel: string;
  roiBusinessPercent: number;
  roiTotalPercent: number;
  bepYears: number;
  estimatedRoomRentLabel: string;
  imageExterior: string;
  imageInterior1: string;
  imageInterior2: string;
  imageFloorplan: string;
  variants?: string[];
}

export const SITE_METRICS = [
  {
    value: '55.000+',
    label: 'Mahasiswa Aktif di Jatinangor',
    detail: 'Basis penyewa potensial setiap tahun',
  },
  {
    value: '7.000+',
    label: 'Mahasiswa Baru / Tahun',
    detail: 'Permintaan hunian terus bertumbuh',
  },
  {
    value: '4 + 2 Thn',
    label: 'Garansi Okupansi',
    detail: 'Perlindungan terhadap risiko kamar kosong',
  },
  {
    value: '15,56%',
    label: 'Potensi ROI Total / Tahun',
    detail: 'ROI bisnis kost + estimasi capital gain 5%',
  },
];

export const LOCATION_DISTANCES = [
  { name: 'Area Kuliner', time: '± 1 Menit', group: 'fasilitas' },
  { name: 'Pusat Perbelanjaan', time: '± 3 Menit', group: 'fasilitas' },
  { name: 'UNPAD Jatinangor', time: '± 5 Menit', group: 'kampus' },
  { name: 'ITB Jatinangor', time: '± 6 Menit', group: 'kampus' },
  { name: 'IKOPIN Jatinangor', time: '± 7 Menit', group: 'kampus' },
  { name: 'Gerbang Tol', time: '± 10 Menit', group: 'akses' },
  { name: 'Stasiun Kereta', time: '± 18 Menit', group: 'akses' },
];

export const KEY_ADVANTAGES = [
  {
    index: '01',
    title: 'Garansi Okupansi 4+2 Tahun',
    description:
      'Skema perlindungan investasi hingga 6 tahun (4 tahun masa studi normal + 2 tahun masa studi lanjutan) untuk menjaga kestabilan arus kas pemilik unit.',
  },
  {
    index: '02',
    title: 'Full Furnished Siap Huni',
    description:
      'Setiap kamar dilengkapi 12 item perlengkapan termasuk AC Midea 1/2 PK, Water Heater Ariston 10L, dipan, kasur Royal Foam, lemari, dan meja belajar.',
  },
  {
    index: '03',
    title: 'Legalitas SHM & Skema Syariah',
    description:
      'Kepemilikan Sertifikat Hak Milik (SHM) atas tanah dan bangunan dengan pembayaran cash keras atau cicilan syariah tanpa riba, tanpa KPR bank, dan tanpa gharar.',
  },
  {
    index: '04',
    title: 'Shuttle Bus & Keamanan 24 Jam',
    description:
      'Dilengkapi halte & armada Shuttle Bus Harmonia, One Gate System, CCTV kawasan 24 jam, petugas keamanan, taman, area parkir, serta area masjid.',
  },
];

export const UNIT_TYPES: UnitType[] = [
  {
    id: 'dara',
    blok: 'Blok D',
    name: 'Dara',
    category: 'Rukost Mezzanine',
    subtitle: '2 Kamar Mezzanine · 1 Lantai',
    totalUnits: 12,
    landArea: '14 m²',
    buildingArea: '23 m²',
    bedrooms: 2,
    bathrooms: 2,
    floors: '1 Lantai + Mezzanine',
    furnished: 'Full Furnished',
    description:
      'Pilihan investasi paling efisien dengan ROI total tertinggi di kelasnya. Mengoptimalkan ruang vertikal mezzanine untuk dua kamar mandi dalam dan minibar komunal.',
    priceJuta: 250,
    priceLabel: 'Rp 250 jt',
    netProfitPerMonthJuta: 2.2,
    netProfitLabel: 'Rp 2,2 jt / bln',
    roiBusinessPercent: 10.56,
    roiTotalPercent: 15.56,
    bepYears: 9.47,
    estimatedRoomRentLabel: 'Rp 1,35 jt / kamar',
    imageExterior: '/assets/images/unit-ayman-ext.jpg',
    imageInterior1: '/assets/images/unit-ayman-int1.jpg',
    imageInterior2: '/assets/images/unit-ayman-int2.jpg',
    imageFloorplan: '/assets/images/plan-dara.jpg',
  },
  {
    id: 'ayman',
    blok: 'Blok A',
    name: 'Ayman',
    category: 'Rukost Mezzanine',
    subtitle: '2 Kamar Mezzanine · 1 Lantai',
    totalUnits: 12,
    landArea: '14 m²',
    buildingArea: '23 m²',
    bedrooms: 2,
    bathrooms: 2,
    floors: '1 Lantai + Mezzanine',
    furnished: 'Full Furnished',
    description:
      'Rumah kost berkonsep mezzanine yang memanfaatkan tata ruang fungsional, dilengkapi akses serta area yang dikelola secara mandiri oleh pemilik.',
    priceJuta: 299,
    priceLabel: 'Rp 299 jt',
    netProfitPerMonthJuta: 2.2,
    netProfitLabel: 'Rp 2,2 jt / bln',
    roiBusinessPercent: 8.83,
    roiTotalPercent: 13.83,
    bepYears: 11.33,
    estimatedRoomRentLabel: 'Rp 1,35 jt / kamar',
    imageExterior: '/assets/images/unit-ayman-ext.jpg',
    imageInterior1: '/assets/images/unit-ayman-int1.jpg',
    imageInterior2: '/assets/images/unit-ayman-int2.jpg',
    imageFloorplan: '/assets/images/plan-ayman.jpg',
  },
  {
    id: 'eulis',
    blok: 'Blok E',
    name: 'Eulis',
    category: 'Rumah Kost',
    subtitle: '2 Kamar · 1 Lantai',
    totalUnits: 14,
    landArea: '24,80 m²',
    buildingArea: '22,00 m²',
    bedrooms: 2,
    bathrooms: 2,
    floors: '1 Lantai',
    furnished: 'Full Furnished',
    description:
      'Konsep rumah kost 1 lantai 2 kamar sebagai investasi hunian kost entry-level yang terjangkau dengan pembagian ruang seimbang dan area terbuka hijau.',
    priceJuta: 333,
    priceLabel: 'Rp 333 jt',
    netProfitPerMonthJuta: 2.3,
    netProfitLabel: 'Rp 2,3 jt / bln',
    roiBusinessPercent: 8.29,
    roiTotalPercent: 13.29,
    bepYears: 12.07,
    estimatedRoomRentLabel: 'Rp 1,40 jt / kamar',
    imageExterior: '/assets/images/unit-eulis-ext.jpg',
    imageInterior1: '/assets/images/unit-eulis-int1.jpg',
    imageInterior2: '/assets/images/unit-eulis-int2.jpg',
    imageFloorplan: '/assets/images/plan-eulis.jpg',
  },
  {
    id: 'geiby',
    blok: 'Blok G',
    name: 'Geiby',
    category: 'Rukost Mezzanine',
    subtitle: '2 Kamar Mezzanine · 1 Lantai',
    totalUnits: 52,
    landArea: '14,00 m²',
    buildingArea: '23,00 m²',
    bedrooms: 2,
    bathrooms: 2,
    floors: '1 Lantai + Mezzanine',
    furnished: 'Full Furnished',
    variants: ['G1–G45 (Tipe Memanjang)', 'G46–G52 (Tipe Menyamping)'],
    description:
      'Cluster utama dengan 52 unit pilihan orientasi memanjang (G1–G45) dan menyamping (G46–G52), akses masuk dan tangga pribadi dalam satu kepemilikan.',
    priceJuta: 350,
    priceLabel: 'Rp 350 jt',
    netProfitPerMonthJuta: 2.2,
    netProfitLabel: 'Rp 2,2 jt / bln',
    roiBusinessPercent: 7.54,
    roiTotalPercent: 12.54,
    bepYears: 13.26,
    estimatedRoomRentLabel: 'Rp 1,35 jt / kamar',
    imageExterior: '/assets/images/unit-geiby-ext.jpg',
    imageInterior1: '/assets/images/unit-ayman-int1.jpg',
    imageInterior2: '/assets/images/unit-ayman-int2.jpg',
    imageFloorplan: '/assets/images/plan-geiby-side.jpg',
  },
  {
    id: 'fathya',
    blok: 'Blok F',
    name: 'Fathya',
    category: 'Rumah Kost',
    subtitle: '4 Kamar · 2 Lantai',
    totalUnits: 8,
    landArea: '28,00 m²',
    buildingArea: '52,00 m²',
    bedrooms: 4,
    bathrooms: 4,
    floors: '2 Lantai',
    furnished: 'Full Furnished',
    description:
      'Rumah kost 2 lantai 4 kamar dengan akses masuk dan tangga pribadi. Memberikan privasi maksimal serta imbal hasil bisnis kostan 10,43% per tahun.',
    priceJuta: 575,
    priceLabel: 'Rp 575 jt',
    netProfitPerMonthJuta: 5.0,
    netProfitLabel: 'Rp 5 jt / bln',
    roiBusinessPercent: 10.43,
    roiTotalPercent: 15.43,
    bepYears: 9.58,
    estimatedRoomRentLabel: 'Rp 1,50 jt / kamar',
    imageExterior: '/assets/images/unit-fathya-ext.jpg',
    imageInterior1: '/assets/images/unit-eulis-int1.jpg',
    imageInterior2: '/assets/images/unit-eulis-int2.jpg',
    imageFloorplan: '/assets/images/plan-fathya.jpg',
  },
  {
    id: 'cindy',
    blok: 'Blok C',
    name: 'Cindy',
    category: 'Apart Kost',
    subtitle: '4 Kamar · 2 Lantai',
    totalUnits: 14,
    landArea: '31,86 m²',
    buildingArea: '61,80 m²',
    bedrooms: 4,
    bathrooms: 4,
    floors: '2 Lantai',
    furnished: 'Full Furnished',
    extraFeature: 'Dapur Bersama & Smart TV 32"',
    description:
      'Konsep dua unit dalam satu bangunan dengan tangga bersama di tengah dan dapur bersama. Dilengkapi Smart TV 32 inci di setiap kamar dengan ROI total 14,6%.',
    priceJuta: 650,
    priceLabel: 'Rp 650 jt',
    netProfitPerMonthJuta: 5.2,
    netProfitLabel: 'Rp 5,2 jt / bln',
    roiBusinessPercent: 9.6,
    roiTotalPercent: 14.6,
    bepYears: 10.42,
    estimatedRoomRentLabel: 'Rp 1,55 jt / kamar',
    imageExterior: '/assets/images/unit-cindy-ext.jpg',
    imageInterior1: '/assets/images/unit-bajra-int1.jpg',
    imageInterior2: '/assets/images/unit-bajra-int2.jpg',
    imageFloorplan: '/assets/images/plan-cindy.jpg',
  },
  {
    id: 'bajra',
    blok: 'Blok B',
    name: 'Bajra',
    category: 'Rumah Kost',
    subtitle: '4 Kamar · 2 Lantai',
    totalUnits: 1,
    landArea: '40,50 m²',
    buildingArea: '77,78 m²',
    bedrooms: 4,
    bathrooms: 4,
    floors: '2 Lantai',
    furnished: 'Full Furnished',
    extraFeature: 'Smart TV 32" & Tangga Pribadi',
    description:
      'Unit rumah kost 4 kamar paling lega (LB 77,78 m²) dengan akses masuk, tangga pribadi, dan fasilitas Smart TV 32 inci. Eksklusif hanya tersedia 1 unit.',
    priceJuta: 750,
    priceLabel: 'Rp 750 jt',
    netProfitPerMonthJuta: 5.4,
    netProfitLabel: 'Rp 5,4 jt / bln',
    roiBusinessPercent: 8.64,
    roiTotalPercent: 13.64,
    bepYears: 11.57,
    estimatedRoomRentLabel: 'Rp 1,60 jt / kamar',
    imageExterior: '/assets/images/unit-bajra-ext.jpg',
    imageInterior1: '/assets/images/unit-bajra-int1.jpg',
    imageInterior2: '/assets/images/unit-bajra-int2.jpg',
    imageFloorplan: '/assets/images/plan-bajra.jpg',
  },
  {
    id: 'harmonia',
    blok: 'Blok H',
    name: 'Harmonia',
    category: 'Ruko Komersial',
    subtitle: 'Ruko Komersial · 2 Lantai',
    totalUnits: 5,
    landArea: '32,00 m²',
    buildingArea: '56,00 m²',
    bedrooms: 0,
    bathrooms: 1,
    floors: '2 Lantai',
    furnished: 'Full Furnished',
    extraFeature: 'Area Display 2 Lantai · Hadap Jalan Utama',
    description:
      'Pusat aktivitas bisnis strategis tepat di gerbang kawasan dan halte shuttle bus, menangkap captive market mahasiswa dan penghuni 113+ unit rumah kost.',
    priceJuta: 999,
    priceLabel: 'Rp 999 jt',
    netProfitPerMonthJuta: 4.25,
    netProfitLabel: 'Rp 4,25 jt / bln',
    roiBusinessPercent: 5.11,
    roiTotalPercent: 10.11,
    bepYears: 19.59,
    estimatedRoomRentLabel: 'Sewa Ruko 2 Lantai',
    imageExterior: '/assets/images/unit-harmonia-ext.jpg',
    imageInterior1: '/assets/images/unit-harmonia-row.jpg',
    imageInterior2: '/assets/images/unit-eulis-int2.jpg',
    imageFloorplan: '/assets/images/plan-harmonia.jpg',
  },
];

export const BUILDING_SPECS = [
  {
    category: 'Struktur',
    items: [
      'Besi D12',
      'Semen Gresik / Semen Padang / Setara',
      'Dak dengan Wiremesh dan Bondek 0.75 mm',
    ],
  },
  {
    category: 'Arsitektur & Fasad',
    items: [
      'Dinding bata ringan 7.5 cm',
      'Keramik 60x60 & 30x90 Matt Surface Gray ex. Sandimas / Setara',
      'Pintu kamar Solid Engineering + Smart Doorlock ex. ClenP / Setara',
      'Pintu kamar mandi uPVC & kusen aluminium ex. Inkalum + kaca 5 mm',
      'Cat interior Dulux Putih & eksterior Weathershield (putih, biru, kuning)',
      'Railing tangga besi hollow 40/40 dan 40/60',
    ],
  },
  {
    category: 'Sanitair & Utilitas',
    items: [
      'Pipa air hujan, kotor & bekas PVC Tipe D ex. Rucika',
      'Pipa air bersih PVC Tipe AW ex. Rucika',
      'Closet duduk ex. Vlok 680 / setara',
      'Floordrain, roofdrain & shower set ex. Onda',
      'Toren kapasitas 1000 liter ex. Profil Tank & Biotank ex. Biofill',
    ],
  },
  {
    category: 'Atap',
    items: [
      'Penutup atap Multiroof pasir Dark Gray',
      'Rangka baja ringan C 0.75',
    ],
  },
];

export const INTERIOR_SPECS = [
  { item: 'Lemari Pakaian', dimension: '50 × 60 × 190 cm', spec: 'Plywood 9mm–18mm' },
  { item: 'Meja Belajar', dimension: '80 × 60 × 75 cm', spec: 'Plywood 9mm–18mm, hollow' },
  { item: 'Kursi Belajar', dimension: 'Ukuran Standard', spec: 'Ergonomis siap pakai' },
  { item: 'Dipan', dimension: '200 × 90 × 30 cm', spec: 'Kayu Pallete fin. Plitur' },
  { item: 'Kasur', dimension: '200 × 90 × 30 cm', spec: 'Royal Foam Grand' },
  { item: 'Air Conditioner (AC)', dimension: '1/2 PK', spec: 'MIDEA / setara' },
  { item: 'Smart TV (Blok B & C)', dimension: '32 Inch', spec: 'CooCaa' },
  { item: 'Water Heater', dimension: '10 Liter', spec: 'Ariston' },
  { item: 'Perlengkapan Tidur & Tirai', dimension: 'Full Set', spec: 'Bantal, Guling, Sprei + Bed Cover, Curtain' },
];

export const IJAROH_BENEFITS = [
  'Iklan dan Pemasaran (Mamikos & Media Sosial)',
  'IPL Kawasan & Keamanan 24 Jam',
  'Utilitas (Listrik & WiFi)',
  'House Keeping Berkala',
  'Maintenance Unit & Peralatan',
];

export const OCCUPANCY_EFFORTS = [
  {
    title: 'Hadir di Platform Kost',
    description: 'Memasarkan unit melalui platform pencarian kost seperti Mamikos untuk menjangkau mahasiswa baru.',
  },
  {
    title: 'Promosi Kamar Tersedia',
    description: 'Mempromosikan kamar kosong secara aktif melalui kanal media sosial tertarget di wilayah Jatinangor.',
  },
  {
    title: 'Peningkatan Layanan Berkelanjutan',
    description: 'Mengelola kebersihan, keamanan, serta armada Shuttle Bus guna menjaga kenyamanan dan retensi penghuni.',
  },
];
