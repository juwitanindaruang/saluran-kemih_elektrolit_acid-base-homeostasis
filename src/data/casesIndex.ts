import {
  ClinicalCase,
  DepartmentName,
  FloorInfo,
  LeaderboardEntry,
  NpcProfile,
  ProfessionName,
  TeamId,
} from '../types';
import { CASES_PART_1 } from './casesPart1';
import { CASES_PART_2 } from './casesPart2';

export const ALL_CASES: ClinicalCase[] = [...CASES_PART_1, ...CASES_PART_2];

export const FLOORS: FloorInfo[] = [
  {
    id: 1,
    name: 'Lantai 1 — Emergency & Patient Registration',
    subtitle: 'IGD, Registrasi Pasien, Ruang Peran Profesi & Pusat Belajar IKes Rajawali',
    description:
      'Titik masuk rumah sakit virtual. Registrasi identitas pasien, pilih peran profesi kesehatan, pelajari modul & 60 slide PPT IKes Rajawali, serta akses ekspor skrip Luau Roblox Studio.',
    departments: [],
    accentColor: '#0D9488',
  },
  {
    id: 2,
    name: 'Lantai 2 — Phlebotomy & Specimen Collection',
    subtitle: 'Area Flebotomi, Pemilihan Tabung Vakum, Pelabelan & Transportasi Sampel',
    description:
      'Latih seluruh kompetensi pra-analitik: verifikasi 2 identitas pasien, urutan tabung vakum (order of draw), pencegahan hemolisis & kontaminasi cairan infus, serta transportasi spesimen AGD dan kultur.',
    departments: ['Pra-Analitik'],
    accentColor: '#0284C7',
  },
  {
    id: 3,
    name: 'Lantai 3 — Clinical Laboratory',
    subtitle: 'Hematologi, Kimia Klinik, Urinalisis, Cairan Tubuh & Imunologi-Serologi',
    description:
      'Laboratorium inti rumah sakit modern dengan analyzer otomatis, mikroskop binokuler, dan workbench interpretasi darah tepi, elektrolit, AGD 4-langkah, sedimen urin, LCS/efusi, serta serologi.',
    departments: ['Hematologi', 'Kimia Klinik', 'Urinalisis', 'Cairan Tubuh', 'Imunologi'],
    accentColor: '#0F766E',
  },
  {
    id: 4,
    name: 'Lantai 4 — Microbiology & Molecular Laboratory',
    subtitle: 'Biosafety Cabinet, Pewarnaan Gram/BTA, Kultur, AST & RT-PCR Molekuler',
    description:
      'Area bertekanan terkontrol untuk pemeriksaan pewarnaan Gram, BTA Ziehl-Neelsen, kultur darah/urin/feses, uji kepekaan antibiotik (AST), serta amplifikasi RT-PCR dan pencegahan kontaminasi amplikon.',
    departments: ['Mikrobiologi', 'Molekuler'],
    accentColor: '#7C3AED',
  },
  {
    id: 5,
    name: 'Lantai 5 — Blood Bank & Quality Control',
    subtitle: 'Imunohematologi, Uji Silang Serasi, Westgard QC & Pelaporan Nilai Kritis',
    description:
      'Pusat keselamatan pasien tertinggi: penetapan golongan darah ABO/Rhesus, crossmatch mayor-minor, evaluasi aturan Westgard (1-3s, 2-2s, R-4s), dan eskalasi read-back nilai kritis.',
    departments: ['Bank Darah', 'Quality Control', 'Keselamatan Pasien'],
    accentColor: '#DC2626',
  },
];

export interface DepartmentMeta {
  name: DepartmentName;
  floor: 1 | 2 | 3 | 4 | 5;
  color: string;
  shortDesc: string;
  x: number;
  z: number;
}

export const DEPARTMENT_META: Record<DepartmentName, DepartmentMeta> = {
  'Pra-Analitik': {
    name: 'Pra-Analitik',
    floor: 2,
    color: '#0284C7',
    shortDesc: 'Identifikasi pasien, tabung vakum, flebotomi & transportasi spesimen (Kasus 1–10)',
    x: 0,
    z: -4.5,
  },
  Hematologi: {
    name: 'Hematologi',
    floor: 3,
    color: '#DC2626',
    shortDesc: 'Anemia, apusan darah tepi, DBD, leukositosis, trombositopenia & koagulasi (Kasus 11–17)',
    x: -10,
    z: -5.5,
  },
  'Kimia Klinik': {
    name: 'Kimia Klinik',
    floor: 3,
    color: '#0D9488',
    shortDesc: 'Glukosa/KAD, fungsi ginjal, hati, lipid, kalium kritis, natrium & AGD (Kasus 18–24)',
    x: -3.5,
    z: -6.5,
  },
  Urinalisis: {
    name: 'Urinalisis',
    floor: 3,
    color: '#D97706',
    shortDesc: 'ISK nitrit/leukosit esterase, hematuria, silinder & kristal urin (Kasus 25–27)',
    x: 3.5,
    z: -6.5,
  },
  'Cairan Tubuh': {
    name: 'Cairan Tubuh',
    floor: 3,
    color: '#0369A1',
    shortDesc: 'Analisis cairan serebrospinal (LCS) meningitis & transudat/eksudat pleura (Kasus 28–29)',
    x: 10,
    z: -5.5,
  },
  Imunologi: {
    name: 'Imunologi',
    floor: 3,
    color: '#4F46E5',
    shortDesc: 'NS1/IgM Dengue, HBsAg, skrining HIV/Sifilis & panel CRP/RF (Kasus 37–40)',
    x: 0,
    z: 5.5,
  },
  Mikrobiologi: {
    name: 'Mikrobiologi',
    floor: 4,
    color: '#7C3AED',
    shortDesc: 'Pewarnaan Gram, BTA ZN, kultur urin/darah, AST & mikrobiologi feses (Kasus 30–36)',
    x: -6.5,
    z: -4.5,
  },
  Molekuler: {
    name: 'Molekuler',
    floor: 4,
    color: '#2563EB',
    shortDesc: 'Ekstraksi RNA/DNA, validasi kurva RT-PCR & pengendalian kontaminasi (Kasus 45–46)',
    x: 6.5,
    z: -4.5,
  },
  'Bank Darah': {
    name: 'Bank Darah',
    floor: 5,
    color: '#B91C1C',
    shortDesc: 'ABO/Rhesus, diskrepansi, crossmatch inkompatibel & reaksi transfusi (Kasus 41–44)',
    x: -8.5,
    z: -5,
  },
  'Quality Control': {
    name: 'Quality Control',
    floor: 5,
    color: '#0F766E',
    shortDesc: 'Aturan Westgard 1-3s, pergeseran tren QC & validasi pra-rilis hasil (Kasus 47–49)',
    x: 0,
    z: -6,
  },
  'Keselamatan Pasien': {
    name: 'Keselamatan Pasien',
    floor: 5,
    color: '#EA580C',
    shortDesc: 'Pelaporan nilai kritis read-back & pencegahan kesalahan fatal pasien (Kasus 50)',
    x: 8.5,
    z: -5,
  },
};

export interface ProfessionMeta {
  name: ProfessionName;
  coatColor: string;
  accentColor: string;
  roleTitle: string;
  scope: string;
  x: number;
  z: number;
}

export const PROFESSIONS: ProfessionMeta[] = [
  {
    name: 'Mahasiswa ATLM',
    coatColor: '#F8FAFC',
    accentColor: '#0D9488',
    roleTitle: 'Ahli Teknologi Laboratorium Medik',
    scope:
      'Pengambilan & verifikasi spesimen, pemeriksaan laboratorium, kontrol mutu (QC), validasi teknis & pelaporan nilai kritis sesuai SOP.',
    x: -10.5,
    z: -5.5,
  },
  {
    name: 'Dokter',
    coatColor: '#FFFFFF',
    accentColor: '#1D4ED8',
    roleTitle: 'Dokter Klinisi / Sp.PK',
    scope:
      'Menetapkan permintaan pemeriksaan klinis, menerima pelaporan nilai kritis (read-back), menegakkan diagnosis & terapi medis.',
    x: -6.3,
    z: -5.5,
  },
  {
    name: 'Perawat',
    coatColor: '#E0F2FE',
    accentColor: '#0284C7',
    roleTitle: 'Perawat Ruangan / IGD',
    scope:
      'Identifikasi pasien di ruang perawatan, monitoring EKG/tanda vital, perawatan jalur infus/NGT & kolaborasi tindakan darurat.',
    x: -2.1,
    z: -5.5,
  },
  {
    name: 'Apoteker',
    coatColor: '#ECFDF5',
    accentColor: '#059669',
    roleTitle: 'Apoteker Klinis',
    scope:
      'Evaluasi interaksi obat dengan hasil lab (diuretik, antikoagulan, antibiotik) & konseling farmakoterapi pasien.',
    x: 2.1,
    z: -5.5,
  },
  {
    name: 'Radiografer',
    coatColor: '#EEF2FF',
    accentColor: '#4F46E5',
    roleTitle: 'Radiografer Diagnostik',
    scope:
      'Pencitraan radiologi (toraks, abdomen) untuk korelasi hasil laboratorium cairan pleura, TB paru & infeksi berat.',
    x: 6.3,
    z: -5.5,
  },
  {
    name: 'Analis Mikrobiologi',
    coatColor: '#F5F3FF',
    accentColor: '#7C3AED',
    roleTitle: 'ATLM Spesialis Mikrobiologi & Molekuler',
    scope:
      'Biosafety Level 2, pewarnaan Gram/BTA, kultur patogen, uji kepekaan antibiotik (AST) & amplifikasi RT-PCR.',
    x: 10.5,
    z: -5.5,
  },
];

export interface TeamMeta {
  id: TeamId;
  name: string;
  tagline: string;
  color: string;
  basePoints: number;
  memberCount: number;
}

export const TEAMS: TeamMeta[] = [
  {
    id: 'hematologi',
    name: 'Tim Hematologi Rajawali',
    tagline: 'Presisi Morfologi & Koagulasi',
    color: '#DC2626',
    basePoints: 4850,
    memberCount: 5,
  },
  {
    id: 'kimia',
    name: 'Tim Kimia Klinik & AGD',
    tagline: 'Cepat Tanggap Elektrolit & Asam-Basa',
    color: '#0D9488',
    basePoints: 5120,
    memberCount: 5,
  },
  {
    id: 'mikrobiologi',
    name: 'Tim Mikrobiologi & PCR',
    tagline: 'Aseptis, Akurat & Bebas Kontaminasi',
    color: '#7C3AED',
    basePoints: 4680,
    memberCount: 4,
  },
  {
    id: 'bankdarah',
    name: 'Tim Bank Darah & QC',
    tagline: 'Zero Defect & Keselamatan Pasien',
    color: '#0284C7',
    basePoints: 4990,
    memberCount: 5,
  },
];

export const NPCS: NpcProfile[] = [
  {
    id: 'npc-dokter-juwita',
    name: 'dr. Juwita Ninda S., M.Kes',
    role: 'Dokter',
    floor: 1,
    x: -7,
    z: 3.5,
    coatColor: '#FFFFFF',
    accentColor: '#1D4ED8',
    greeting:
      'Selamat datang di Hospital Lab Simulator IKes Rajawali! Pastikan Anda memahami fisiologi saluran kemih, cairan, elektrolit, dan 4 langkah interpretasi AGD sebelum memvalidasi kasus klinis.',
    clinicalTip:
      'Ingat selalu: 98% Kalium berada di intraseluler. Jika pasien tanpa gejala memiliki K+ 7,2 mmol/L, evaluasi dulu kemungkinan hemolisis pra-analitik!',
    scopeNote:
      'Kolaborasi Dokter–ATLM: ATLM menjaga mutu analitik & segera melaporkan nilai kritis via read-back; dokter menetapkan diagnosis & terapi klinis.',
  },
  {
    id: 'npc-perawat-sinta',
    name: 'Ns. Sinta Permata, S.Kep',
    role: 'Perawat',
    floor: 2,
    x: -7.5,
    z: 1.5,
    coatColor: '#E0F2FE',
    accentColor: '#0284C7',
    greeting:
      'Halo rekan ATLM! Pasien baru masuk IGD dengan keluhan sesak dan dehidrasi. Tolong bantu verifikasi dua identitas pasien sebelum flebotomi, ya.',
    clinicalTip:
      'Jangan pernah mengambil sampel darah di atas jalur infus yang sedang menetes karena pengenceran cairan infus akan memalsukan kadar glukosa, natrium, dan Hb.',
    scopeNote:
      'Komunikasi efektif SBAR antara Perawat dan ATLM mencegah penolakan sampel dan mempercepat penanganan pasien kritis.',
  },
  {
    id: 'npc-apoteker-budi',
    name: 'apt. Budi Santoso, M.Farm',
    role: 'Apoteker',
    floor: 3,
    x: -9,
    z: 4.5,
    coatColor: '#ECFDF5',
    accentColor: '#059669',
    greeting:
      'Salam sejawat! Beberapa pasien rawat inap mendapat terapi furosemid jangka panjang dan heparin. Mari kita sinkronkan data obat dengan hasil elektrolit dan koagulasi.',
    clinicalTip:
      'Diuretik loop (furosemid) sering memicu hipokalemia, hipokloremia, dan alkalosis metabolik. Waspadai juga dampak pemberian insulin+glukosa yang menggeser K+ masuk ke sel.',
    scopeNote:
      'Apoteker membantu menelusuri faktor interferensi obat terhadap hasil laboratorium klinik.',
  },
  {
    id: 'npc-radiografer-dimas',
    name: 'Dimas Pratama, A.Md.Rad',
    role: 'Radiografer',
    floor: 3,
    x: 9,
    z: 4.5,
    coatColor: '#EEF2FF',
    accentColor: '#4F46E5',
    greeting:
      'Halo tim lab! Foto toraks pasien ruang paru menunjukkan efusi pleura masif dan infiltrat apeks. Mohon koordinasi hasil analisis cairan pleura dan BTA sputumnya.',
    clinicalTip:
      'Korelasi radiologi dan laboratorium (Kriteria Light & BTA Ziehl-Neelsen) sangat krusial untuk membedakan transudat, eksudat, dan infeksi TB aktif.',
    scopeNote:
      'Radiografer & ATLM bekerja lintas departemen diagnostik untuk memberikan gambaran objektif bagi dokter penanggung jawab.',
  },
  {
    id: 'npc-mikro-ratna',
    name: 'Ratna Dewi, S.Tr.AK',
    role: 'Analis Mikrobiologi',
    floor: 4,
    x: 0,
    z: 3.5,
    coatColor: '#F5F3FF',
    accentColor: '#7C3AED',
    greeting:
      'Selamat datang di Lantai 4 Mikrobiologi & Molekuler! Pastikan APD lengkap dan seluruh pekerjaan aerosol dilakukan di dalam Biosafety Cabinet (BSC).',
    clinicalTip:
      'Untuk RT-PCR, terapkan alur satu arah (unidirectional workflow) dan periksa selalu kontrol negatif (NTC) serta internal control sebelum merilis hasil Ct.',
    scopeNote:
      'Biosafety dan pengendalian kontaminasi amplikon adalah standar wajib pada laboratorium mikrobiologi dan biologi molekuler.',
  },
  {
    id: 'npc-qc-hendra',
    name: 'Hendra Wijaya, S.Tr.Kes',
    role: 'Mahasiswa ATLM',
    floor: 5,
    x: 0,
    z: 3.5,
    coatColor: '#F8FAFC',
    accentColor: '#DC2626',
    greeting:
      'Anda berada di Lantai 5 Bank Darah & Quality Control. Di lantai ini tidak ada kompromi terhadap keselamatan pasien!',
    clinicalTip:
      'Ingat 3 aturan emas: (1) Jangan rilis darah crossmatch inkompatibel, (2) Tahan hasil pasien bila QC gagal 1-3s, (3) Laporkan nilai kritis segera dengan dokumentasi read-back.',
    scopeNote:
      'Validasi mutu internal (IQC) dan imunohematologi adalah garis pertahanan terakhir sebelum hasil laboratorium memengaruhi keputusan klinis.',
  },
];

export const SEED_LEADERBOARD: LeaderboardEntry[] = [
  {
    id: 'seed-1',
    name: 'Nadia Putri Rahayu',
    role: 'Mahasiswa ATLM',
    teamId: 'kimia',
    points: 2840,
    accuracy: 95,
    casesCompleted: 14,
    avgTimeSec: 36,
    badge: 'Master AGD & Elektrolit',
  },
  {
    id: 'seed-2',
    name: 'Rizky Maulana Pratama',
    role: 'Analis Mikrobiologi',
    teamId: 'mikrobiologi',
    points: 2510,
    accuracy: 92,
    casesCompleted: 12,
    avgTimeSec: 41,
    badge: 'Penjaga Biosafety',
  },
  {
    id: 'seed-3',
    name: 'Aulia Azzahra',
    role: 'Mahasiswa ATLM',
    teamId: 'bankdarah',
    points: 2380,
    accuracy: 94,
    casesCompleted: 11,
    avgTimeSec: 39,
    badge: 'Zero Defect QC',
  },
  {
    id: 'seed-4',
    name: 'Fajar Nugroho',
    role: 'Mahasiswa ATLM',
    teamId: 'hematologi',
    points: 2150,
    accuracy: 89,
    casesCompleted: 10,
    avgTimeSec: 44,
    badge: 'Analis Hematologi Andal',
  },
  {
    id: 'seed-5',
    name: 'Siti Nurhaliza',
    role: 'Mahasiswa ATLM',
    teamId: 'kimia',
    points: 1890,
    accuracy: 91,
    casesCompleted: 9,
    avgTimeSec: 42,
    badge: 'Kolaborator SBAR',
  },
  {
    id: 'seed-6',
    name: 'Bagas Adi Saputra',
    role: 'Mahasiswa ATLM',
    teamId: 'bankdarah',
    points: 1620,
    accuracy: 87,
    casesCompleted: 8,
    avgTimeSec: 47,
    badge: 'Flebotomis Teliti',
  },
];

export function getCasesByDepartment(dept: DepartmentName): ClinicalCase[] {
  return ALL_CASES.filter((c) => c.module === dept);
}

export function getCaseById(id: number): ClinicalCase | undefined {
  return ALL_CASES.find((c) => c.id === id);
}
