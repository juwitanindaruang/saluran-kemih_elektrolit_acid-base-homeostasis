import { LearningSlide } from '../types';

export const LEARNING_SLIDES: LearningSlide[] = [
  // BAGIAN 1: ANATOMI & FISIOLOGI SALURAN KEMIH
  {
    id: 'slide-p1-1',
    part: 'Bagian 1 — Saluran Kemih',
    slideNumber: 'Slide 1–7 · Modul Hal. 2–4',
    title: 'Anatomi Sistem Urinaria & Struktur Makroskopis Ginjal',
    summary:
      'Sistem urinaria terdiri atas 4 organ utama: Ginjal (sepasang), Ureter, Kandung Kemih (Vesika Urinaria), dan Uretra. Ginjal terletak retroperitoneal (T12–L3) dan ginjal kanan lebih rendah karena tertekan hepar.',
    bullets: [
      'Bentuk ginjal seperti kacang merah dengan berat ±120–150 g (ukuran 11×6×3 cm) dengan korteks di luar dan medula (piramida renalis) di dalam.',
      'Setiap ginjal memiliki ±1 juta nefron sebagai unit fungsional terkecil pembentuk urine.',
      'Kelenjar adrenal berada di kutub atas ginjal, tetapi BUKAN bagian dari organ utama sistem urinaria.',
      'Proses pembentukan urine meliputi 3 tahap utama: Filtrasi (glomerulus), Reabsorpsi (tubulus proksimal), dan Augmentasi/Sekresi (tubulus distal & kolektivus).',
    ],
    table: {
      headers: ['Bagian Nefron', 'Fungsi Utama', 'Hasil Proses'],
      rows: [
        ['Glomerulus & Kapsula Bowman', 'Filtrasi plasma darah tanpa protein besar & sel darah', 'Urine primer (filtrat glomerulus)'],
        ['Tubulus Kontortus Proksimal', 'Reabsorpsi glukosa, asam amino, garam & sebagian besar air', 'Urine sekunder (kadar urea meningkat)'],
        ['Lengkung Henle', 'Pengaturan osmolaritas medula & pemekatan urine (countercurrent)', 'Filtrat terkonsentrasi'],
        ['Tubulus Kontortus Distal', 'Sekresi H+, K+, NH3 & reabsorpsi Na+/air (aldosteron)', 'Penyesuaian elektrolit & pH'],
        ['Tubulus Kolektivus', 'Reabsorpsi air akhir di bawah pengaruh hormon ADH', 'Urine sesungguhnya menuju kaliks & pelvis'],
      ],
    },
    relatedCaseIds: [19, 25, 26, 27],
  },
  {
    id: 'slide-p1-2',
    part: 'Bagian 1 — Saluran Kemih',
    slideNumber: 'Slide 8–16 · Modul Hal. 4–6',
    title: 'Ureter, Kandung Kemih, Refleks Miksi & Perbedaan Uretra',
    summary:
      'Ureter (25–30 cm) menyalurkan urine secara peristaltik dan menembus dinding kandung kemih secara oblik sebagai katup alami antirefluks.',
    bullets: [
      'Kapasitas kandung kemih dewasa normal sekitar 300–500 ml; refleks miksi mulai muncul saat isi mencapai ±150–250 ml.',
      'Otot detrusor berkontraksi melalui persarafan parasimpatis (Nervus Pelvikus), sedangkan sfingter uretra eksternus (otot lurik sadar) dipersarafi Nervus Pudendus.',
      'Uretra wanita jauh lebih pendek (3–4 cm) dibanding pria (18–20 cm), sehingga wanita secara anatomis lebih rentan mengalami Infeksi Saluran Kemih (ISK) asendens.',
      'Volume urine normal dewasa: 900–1.400 ml/hari; pH urine normal 4,8–7,5 (rata-rata 6,0); berat jenis 1,003–1,030.',
    ],
    table: {
      headers: ['Aspek Perbandingan', 'Uretra Wanita', 'Uretra Pria'],
      rows: [
        ['Panjang Anatomi', '± 3–4 cm (pendek & lurus)', '± 18–20 cm (pars prostatika, membranosa, spongiosa)'],
        ['Fungsi Saluran', 'Ekskresi urine saja', 'Ekskresi urine & saluran reproduksi (semen)'],
        ['Risiko ISK Asendens', 'Lebih tinggi (dekat perineum/anus)', 'Lebih rendah kecuali ada obstruksi/kateterisasi'],
      ],
    },
    relatedCaseIds: [25, 26, 27, 32],
  },

  // BAGIAN 2: KESEIMBANGAN CAIRAN & HOMEOSTASIS
  {
    id: 'slide-p2-1',
    part: 'Bagian 2 — Cairan Tubuh',
    slideNumber: 'Slide 17–25 · Modul Hal. 7–10',
    title: 'Total Body Water (TBW), Kompartemen Cairan & Dinamika Transpor',
    summary:
      'Air menyusun ±60% berat badan pria dewasa (±50–55% wanita, ±75–80% bayi baru lahir). Perubahan berat badan 1 kg setara dengan perubahan cairan tubuh ±1 liter.',
    bullets: [
      'Cairan Intraseluler (CIS): ±40% BB (2/3 TBW) — kation utama K+, anion utama fosfat (PO4 3−) & protein.',
      'Cairan Ekstraseluler (CES): ±20% BB (1/3 TBW) — terdiri dari Interstisial (15% BB), Plasma/Intravaskular (5% BB), dan Transeluler (1–2% BB).',
      'Kation utama CES adalah Natrium (Na+), sedangkan anion utamanya Klorida (Cl−) dan Bikarbonat (HCO3−).',
      'Transpor aktif (misalnya pompa Na+/K+ ATPase) memindahkan ion melawan gradien konsentrasi dengan energi ATP; tekanan onkotik protein plasma menahan air tetap di dalam pembuluh darah.',
    ],
    table: {
      headers: ['Kompartemen', 'Proporsi Berat Badan', 'Kation Utama', 'Anion Utama'],
      rows: [
        ['Intraseluler (CIS)', '~40% BB (2/3 TBW)', 'K+ (98% K+ tubuh), Mg2+', 'Fosfat (PO4 3−), Protein'],
        ['Interstisial (CES)', '~15% BB', 'Na+', 'Cl−, HCO3−'],
        ['Plasma / Intravaskular (CES)', '~5% BB', 'Na+', 'Cl−, HCO3−, Albumin (onkotik)'],
        ['Transeluler (LCS, pleura, sendi)', '~1–2% BB', 'Na+', 'Cl−, HCO3−'],
      ],
    },
    relatedCaseIds: [23, 28, 29],
  },
  {
    id: 'slide-p2-2',
    part: 'Bagian 2 — Cairan Tubuh',
    slideNumber: 'Slide 26–31 · Modul Hal. 10–12',
    title: 'Regulasi Homeostasis Cairan: ADH, Sistem RAAS & ANP',
    summary:
      'Keseimbangan cairan dikendalikan secara terpadu oleh pusat haus hipotalamus, ADH (vasopresin), sistem Renin-Angiotensin-Aldosteron (RAAS), dan Atrial Natriuretic Peptide (ANP).',
    bullets: [
      'Saat hipovolemia/dehidrasi: osmoreseptor memicu rasa haus dan sekresi ADH dari hipofisis posterior → reabsorpsi air di duktus koligens meningkat → urine pekat.',
      'Penurunan perfusi ginjal mengaktifkan RAAS → Aldosteron meningkatkan reabsorpsi Na+ & air serta sekresi K+.',
      'Saat hipervolemia: peregangan atrium kanan memicu sekresi ANP → menekan aldosteron & ADH → ekskresi Na+ dan air meningkat.',
      'Penurunan tekanan onkotik (hipoalbuminemia) atau kenaikan tekanan hidrostatik memicu perpindahan cairan ke interstisial/rongga pleura (edema/transudat).',
    ],
    relatedCaseIds: [19, 23, 29],
  },

  // BAGIAN 3: GANGGUAN ELEKTROLIT & STUDI KASUS HD
  {
    id: 'slide-p3-1',
    part: 'Bagian 3 — Elektrolit',
    slideNumber: 'Slide 32–37 · Modul Hal. 12–15',
    title: 'Gangguan Kalium, Natrium, Kalsium, Magnesium & Gambaran EKG',
    summary:
      'Elektrolit serum yang menyimpang — terutama Kalium — dapat menimbulkan kegawatan kardiovaskular dan neuromuskular. ATLM wajib membedakan hiperkalemia sejati dari pseudo-hiperkalemia akibat hemolisis!',
    bullets: [
      'Hiperkalemia (K+ > 5,5 mEq/L): EKG khas gelombang T tinggi & runcing (tall T), PR memanjang, gelombang P mendatar/hilang, QRS melebar → risiko aritmia ventrikular & henti jantung. Proteksi membran jantung: Kalsium Glukonat IV.',
      'Hipokalemia (K+ < 3,5 mEq/L): kelemahan otot, ileus paralitik; EKG khas depresi gelombang T, depresi segmen ST & gelombang U menonjol.',
      'Hiponatremia (Na+ < 135 mEq/L): kram perut, mual, muntah, hipotensi postural, konvulsi. Hipernatremia (> 145 mEq/L): haus hebat, mukosa kering, oliguria.',
      'Hipokalsemia (< 4,3 mEq/L): parestesia, refleks hiperaktif, tetani (konversi: 1 mmol Ca2+ = 2 mEq). Hipermagnesemia (> 2,5 mg/dL): refleks tendon menurun & depresi napas.',
    ],
    table: {
      headers: ['Elektrolit', 'Nilai Rujukan Modul', 'Tanda Khas Defisit', 'Tanda Khas Kelebihan'],
      rows: [
        ['Kalium (K+)', '3,5–5,5 mEq/L (mmol/L)', 'Kelemahan otot, EKG T datar & gelombang U', 'EKG Tall T, QRS melebar, aritmia ventrikular'],
        ['Natrium (Na+)', '135–145 mEq/L', 'Kram perut, mual, hipotensi postural, kejang', 'Haus hebat, mukosa kering, oliguria'],
        ['Kalsium (Ca2+)', '4,3–5,3 mEq/L (2,1–2,6 mmol/L)', 'Parestesia, refleks hiperaktif, tetani', 'Letargi, konstipasi, batu ginjal'],
        ['Magnesium (Mg2+)', '1,5–2,5 mg/dL', 'Tremor, hiperrefleksia, aritmia', 'Refleks menurun, napas dangkal (antidot Ca glukonat)'],
        ['Klorida (Cl−)', '95–105 mmol/L', 'Menyertai alkalosis metabolik (muntah/NGT)', 'Hiperkloremia pada asidosis metabolik/pasca-HD'],
      ],
    },
    relatedCaseIds: [4, 22, 23, 50],
  },
  {
    id: 'slide-p3-2',
    part: 'Bagian 3 — Elektrolit',
    slideNumber: 'Slide 38–40 · Modul Hal. 15–16',
    title: 'Studi Kasus Elektrolit Pre-HD vs Post-HD (Hemodialisis)',
    summary:
      'Data nyata pasien gagal ginjal kronik sebelum dan sesudah hemodialisis memperlihatkan penurunan drastis kalium kritis menuju rentang aman.',
    bullets: [
      'Pre-HD: K+ 6,53 mmol/L (hiperkalemia kritis → risiko aritmia/henti jantung), Na+ 137 mmol/L (normal), Cl− 102,7 mmol/L (normal).',
      'Post-HD: K+ turun menjadi 4,25 mmol/L (masuk rentang normal 3,5–5,5 mmol/L), Na+ 141,0 mmol/L (normal), Cl− 109,5 mmol/L (sedikit di atas 105 mmol/L, perlu pemantauan).',
      'Pentingnya Pra-Analitik ATLM: jika K+ tinggi pada pasien tanpa riwayat ginjal & tanpa keluhan, segera cek indeks hemolisis dan ulangi flebotomi tanpa kepalan tangan berlebihan.',
    ],
    table: {
      headers: ['Parameter', 'Pre-HD', 'Post-HD', 'Nilai Rujukan Modul', 'Interpretasi'],
      rows: [
        ['Kalium (K+)', '6,53 mmol/L (Kritis)', '4,25 mmol/L', '3,5–5,5 mmol/L', 'Terkoreksi ke rentang normal'],
        ['Natrium (Na+)', '137,0 mmol/L', '141,0 mmol/L', '135–147 mmol/L', 'Stabil dalam batas normal'],
        ['Klorida (Cl−)', '102,7 mmol/L', '109,5 mmol/L', '95–105 mmol/L', 'Meningkat ringan pasca-HD, evaluasi klinis'],
      ],
    },
    relatedCaseIds: [19, 22, 50],
  },

  // BAGIAN 4: FISIOLOGI KESEIMBANGAN ASAM-BASA
  {
    id: 'slide-p4-1',
    part: 'Bagian 4 — Asam-Basa',
    slideNumber: 'Slide 41–50 · Modul Hal. 16–19',
    title: 'Persamaan Henderson-Hasselbalch & 3 Lini Pertahanan pH Darah',
    summary:
      'Asam adalah donor H+ dan basa adalah akseptor H+. pH arteri normal dipertahankan ketat pada 7,35–7,45 (batas toleransi kehidupan 7,0–7,70) dengan rasio HCO3− : H2CO3 = 20 : 1 (pK = 6,1).',
    bullets: [
      'Lini 1 — Sistem Buffer Kimia (hitungan detik): buffer bikarbonat (ekstraseluler utama), fosfat, dan protein/hemoglobin.',
      'Lini 2 — Kompensasi Respiratorik oleh Paru-Paru (hitungan menit): mengatur pembuangan CO2 melalui kecepatan & kedalaman ventilasi.',
      'Lini 3 — Kompensasi Metabolik oleh Ginjal (beberapa jam hingga hari, paling tuntas): mengekskresikan H+ serta mereabsorpsi dan membentuk HCO3− baru.',
      'Pergeseran K+ & Asam-Basa: pada asidosis, H+ masuk ke sel sehingga K+ keluar ke plasma (memicu hiperkalemia); sebaliknya pada alkalosis atau pemberian insulin+glukosa, K+ masuk ke sel (memicu hipokalemia).',
    ],
    table: {
      headers: ['Gangguan Primer', 'pH', 'PCO2 (35–45 mmHg)', 'HCO3− (22–26 mEq/L)', 'Contoh Penyebab Klinis'],
      rows: [
        ['Asidosis Metabolik', '↓ (< 7,35)', '↓ (kompensasi paru)', '↓ (< 22) searah pH', 'KAD, syok/laktat, gagal ginjal, diare berat'],
        ['Alkalosis Metabolik', '↑ (> 7,45)', '↑ (kompensasi paru)', '↑ (> 26) searah pH', 'Muntah berat, penyedotan NGT, diuretik furosemid'],
        ['Asidosis Respiratorik', '↓ (< 7,35)', '↑ (> 45) berlawanan pH', '↑ (kompensasi ginjal)', 'PPOK, hipoventilasi, overdosis narkotika'],
        ['Alkalosis Respiratorik', '↑ (> 7,45)', '↓ (< 35) berlawanan pH', '↓ (kompensasi ginjal)', 'Cemas/hiperventilasi, fase awal overdosis aspirin'],
      ],
    },
    relatedCaseIds: [9, 18, 24],
  },

  // BAGIAN 5: INTERPRETASI AGD 4 LANGKAH & PRA-ANALITIK AGD
  {
    id: 'slide-p5-1',
    part: 'Bagian 5 — AGD 4-Langkah',
    slideNumber: 'Slide 51–60 · Modul Hal. 19–21',
    title: 'Metode 4 Langkah Interpretasi AGD (ROME) & Mutu Sampel Arteri',
    summary:
      'Gunakan metode 4 langkah sistematis agar interpretasi Analisa Gas Darah (AGD) cepat dan konsisten, serta jaga mutu pra-analitik darah arteri dengan spuit heparin bebas gelembung udara.',
    bullets: [
      'Langkah 1 — Evaluasi pH (7,35–7,45): < 7,35 Asidosis; > 7,45 Alkalosis; jika normal cek kecenderungan (< 7,40 cenderung asam, > 7,40 cenderung basa).',
      'Langkah 2 — Tentukan Gangguan Primer (ROME): Respiratory Opposite (PCO2 berlawanan arah dengan pH) vs Metabolic Equal (HCO3− searah dengan pH).',
      'Langkah 3 — Evaluasi Kompensasi: Belum terkompensasi (komponen lain masih normal), Terkompensasi sebagian (komponen lain berubah tapi pH belum normal), Terkompensasi penuh (pH sudah kembali ke 7,35–7,45).',
      'Langkah 4 — Evaluasi Oksigenasi (PO2): 80–100 mmHg Normal; 60–79 Hipoksemia ringan; 40–59 Hipoksemia sedang; < 40 Hipoksemia berat.',
      'Pra-Analitik Kritis AGD: Jika darah arteri dibiarkan >30 menit di suhu ruang, metabolisme sel berlanjut sehingga PO2 dan pH turun sementara PCO2 naik.',
    ],
    relatedCaseIds: [9, 18, 24, 50],
  },
];

export interface AgdPresetCase {
  id: string;
  label: string;
  source: string;
  clinicalContext: string;
  pH: number;
  pCO2: number;
  hco3: number;
  pO2: number;
  be: number;
  kPlus: number;
  expectedSummary: string;
}

export const OFFICIAL_AGD_CASES: AgdPresetCase[] = [
  {
    id: 'agd-1',
    label: 'Contoh Kasus 1 (Modul Hal. 20)',
    source: 'Modul IKes Rajawali Hal. 20 · Slide 53',
    clinicalContext: 'Pasien asidosis akut dengan pH sangat rendah dan bikarbonat rendah, ventilasi paru belum menormalkan PCO2.',
    pH: 7.2,
    pCO2: 38,
    hco3: 15,
    pO2: 100,
    be: -13,
    kPlus: 5.6,
    expectedSummary: 'Asidosis metabolik belum terkompensasi tanpa hipoksia',
  },
  {
    id: 'agd-2',
    label: 'Contoh Kasus 2 (Modul Hal. 20)',
    source: 'Modul IKes Rajawali Hal. 20 · Slide 54',
    clinicalContext: 'Pasien KAD / asidosis metabolik dengan hiperventilasi kompensatorik (napas Kussmaul) yang menurunkan PCO2.',
    pH: 7.28,
    pCO2: 20,
    hco3: 9,
    pO2: 100,
    be: -17,
    kPlus: 5.8,
    expectedSummary: 'Asidosis metabolik terkompensasi sebagian tanpa hipoksia',
  },
  {
    id: 'agd-3',
    label: 'Contoh Kasus 3 (Modul Hal. 20)',
    source: 'Modul IKes Rajawali Hal. 20 · Slide 55',
    clinicalContext: 'Pasien gagal napas berat / PPOK eksaserbasi dengan retensi CO2 berat dan hipoksemia berat.',
    pH: 7.1,
    pCO2: 95,
    hco3: 29,
    pO2: 35,
    be: -5,
    kPlus: 5.4,
    expectedSummary: 'Asidosis respiratorik terkompensasi sebagian dengan hipoksia berat',
  },
  {
    id: 'agd-4',
    label: 'Bahan Diskusi 1 (Modul Hal. 21)',
    source: 'Modul IKes Rajawali Hal. 21 · Slide 56',
    clinicalContext: 'Pasien dengan kompensasi respiratorik optimal sehingga pH kembali masuk rentang 7,35–7,45, disertai hipoksemia sedang.',
    pH: 7.384,
    pCO2: 23.9,
    hco3: 14.4,
    pO2: 42.2,
    be: -8.7,
    kPlus: 4.5,
    expectedSummary: 'Asidosis metabolik terkompensasi penuh dengan hipoksemia sedang',
  },
  {
    id: 'agd-5',
    label: 'Bahan Diskusi 2 (Modul Hal. 21)',
    source: 'Modul IKes Rajawali Hal. 21 · Slide 57',
    clinicalContext: 'Pasien hiperventilasi akut (kecemasan/nyeri) yang membuang CO2 berlebihan dengan bikarbonat masih normal.',
    pH: 7.5,
    pCO2: 33,
    hco3: 25,
    pO2: 111,
    be: 1.8,
    kPlus: 3.4,
    expectedSummary: 'Alkalosis respiratorik belum terkompensasi tanpa hipoksia',
  },
];

export interface AgdInterpretationResult {
  step1Ph: string;
  step2Primary: string;
  step3Compensation: string;
  step4Oxygenation: string;
  kaliumNote: string;
  finalConclusion: string;
  severity: 'normal' | 'warning' | 'critical';
}

export function interpretAgd4Steps(
  pH: number,
  pCO2: number,
  hco3: number,
  pO2: number,
  kPlus: number
): AgdInterpretationResult {
  // Step 1: pH
  let phState: 'asidosis' | 'alkalosis' | 'normal';
  let step1Ph: string;
  if (pH < 7.35) {
    phState = 'asidosis';
    step1Ph = `pH ${pH.toFixed(3)} (< 7,35) → Asidemia / Asidosis`;
  } else if (pH > 7.45) {
    phState = 'alkalosis';
    step1Ph = `pH ${pH.toFixed(3)} (> 7,45) → Alkalemia / Alkalosis`;
  } else {
    phState = 'normal';
    step1Ph = `pH ${pH.toFixed(3)} (7,35–7,45) → Dalam batas normal (${pH < 7.4 ? 'cenderung asam' : pH > 7.4 ? 'cenderung basa' : 'netral'})`;
  }

  const pco2High = pCO2 > 45;
  const pco2Low = pCO2 < 35;
  const hco3High = hco3 > 26;
  const hco3Low = hco3 < 22;

  // Step 2 & 3: Primary disorder (ROME) & Compensation
  let primaryLabel = 'Normal (Tidak ada gangguan asam-basa)';
  let compLabel = 'Tidak diperlukan kompensasi';
  let step2Primary = `PCO2 ${pCO2.toFixed(1)} mmHg (35–45) & HCO3− ${hco3.toFixed(1)} mEq/L (22–26) dalam batas normal.`;
  let step3Compensation = 'Keseimbangan bikarbonat dan karbon dioksida stabil.';

  if (phState === 'asidosis') {
    if (hco3Low && !pco2High) {
      primaryLabel = 'Asidosis metabolik';
      step2Primary = `HCO3− turun (${hco3.toFixed(1)} mEq/L) searah pH (Metabolic Equal) → Gangguan primer Asidosis Metabolik.`;
      if (pco2Low) {
        compLabel = 'terkompensasi sebagian';
        step3Compensation = `PCO2 turun (${pCO2.toFixed(1)} mmHg) menunjukkan paru sedang mengompensasi, tetapi pH belum normal → Terkompensasi sebagian.`;
      } else {
        compLabel = 'belum terkompensasi';
        step3Compensation = `PCO2 (${pCO2.toFixed(1)} mmHg) masih dalam rentang normal → Belum terkompensasi.`;
      }
    } else if (pco2High && !hco3Low) {
      primaryLabel = 'Asidosis respiratorik';
      step2Primary = `PCO2 naik (${pCO2.toFixed(1)} mmHg) berlawanan arah pH (Respiratory Opposite) → Gangguan primer Asidosis Respiratorik.`;
      if (hco3High) {
        compLabel = 'terkompensasi sebagian';
        step3Compensation = `HCO3− naik (${hco3.toFixed(1)} mEq/L) menunjukkan ginjal mulai mengompensasi, tetapi pH masih < 7,35 → Terkompensasi sebagian.`;
      } else {
        compLabel = 'belum terkompensasi';
        step3Compensation = `HCO3− (${hco3.toFixed(1)} mEq/L) masih normal → Belum terkompensasi.`;
      }
    } else if (pco2High && hco3Low) {
      primaryLabel = 'Asidosis campuran (metabolik & respiratorik)';
      step2Primary = `Baik PCO2 tinggi (${pCO2.toFixed(1)}) maupun HCO3− rendah (${hco3.toFixed(1)}) sama-sama menurunkan pH.`;
      compLabel = 'gangguan campuran';
      step3Compensation = 'Kedua sistem gagal mengompensasi; memerlukan evaluasi klinis segera.';
    }
  } else if (phState === 'alkalosis') {
    if (hco3High && !pco2Low) {
      primaryLabel = 'Alkalosis metabolik';
      step2Primary = `HCO3− naik (${hco3.toFixed(1)} mEq/L) searah pH (Metabolic Equal) → Gangguan primer Alkalosis Metabolik.`;
      if (pco2High) {
        compLabel = 'terkompensasi sebagian';
        step3Compensation = `PCO2 naik (${pCO2.toFixed(1)} mmHg) sebagai kompensasi paru, tetapi pH masih > 7,45 → Terkompensasi sebagian.`;
      } else {
        compLabel = 'belum terkompensasi';
        step3Compensation = `PCO2 (${pCO2.toFixed(1)} mmHg) masih normal → Belum terkompensasi.`;
      }
    } else if (pco2Low && !hco3High) {
      primaryLabel = 'Alkalosis respiratorik';
      step2Primary = `PCO2 turun (${pCO2.toFixed(1)} mmHg) berlawanan arah pH (Respiratory Opposite) → Gangguan primer Alkalosis Respiratorik.`;
      if (hco3Low) {
        compLabel = 'terkompensasi sebagian';
        step3Compensation = `HCO3− turun (${hco3.toFixed(1)} mEq/L) sebagai kompensasi ginjal, tetapi pH masih > 7,45 → Terkompensasi sebagian.`;
      } else {
        compLabel = 'belum terkompensasi';
        step3Compensation = `HCO3− (${hco3.toFixed(1)} mEq/L) masih normal → Belum terkompensasi.`;
      }
    } else if (pco2Low && hco3High) {
      primaryLabel = 'Alkalosis campuran (metabolik & respiratorik)';
      step2Primary = `PCO2 rendah (${pCO2.toFixed(1)}) dan HCO3− tinggi (${hco3.toFixed(1)}) sama-sama menaikkan pH.`;
      compLabel = 'gangguan campuran';
      step3Compensation = 'Gangguan campuran alkalosis respiratorik dan metabolik.';
    }
  } else {
    // pH normal, check full compensation
    if (hco3Low && pco2Low) {
      if (pH <= 7.4) {
        primaryLabel = 'Asidosis metabolik';
        step2Primary = `pH normal cenderung asam (${pH.toFixed(3)}) dengan HCO3− rendah (${hco3.toFixed(1)}) → Gangguan primer Asidosis Metabolik.`;
      } else {
        primaryLabel = 'Alkalosis respiratorik';
        step2Primary = `pH normal cenderung basa (${pH.toFixed(3)}) dengan PCO2 rendah (${pCO2.toFixed(1)}) → Gangguan primer Alkalosis Respiratorik.`;
      }
      compLabel = 'terkompensasi penuh';
      step3Compensation = 'pH berhasil dikembalikan ke rentang 7,35–7,45 oleh organ kompensator → Terkompensasi penuh.';
    } else if (pco2High && hco3High) {
      if (pH <= 7.4) {
        primaryLabel = 'Asidosis respiratorik';
        step2Primary = `pH normal cenderung asam (${pH.toFixed(3)}) dengan PCO2 tinggi (${pCO2.toFixed(1)}) → Gangguan primer Asidosis Respiratorik.`;
      } else {
        primaryLabel = 'Alkalosis metabolik';
        step2Primary = `pH normal cenderung basa (${pH.toFixed(3)}) dengan HCO3− tinggi (${hco3.toFixed(1)}) → Gangguan primer Alkalosis Metabolik.`;
      }
      compLabel = 'terkompensasi penuh';
      step3Compensation = 'pH kembali ke rentang normal 7,35–7,45 → Terkompensasi penuh.';
    }
  }

  // Step 4: Oxygenation
  let oxyLabel: string;
  let step4Oxygenation: string;
  if (pO2 >= 80) {
    oxyLabel = 'tanpa hipoksia';
    step4Oxygenation = `PO2 ${pO2.toFixed(1)} mmHg (≥ 80 mmHg) → Oksigenasi normal (tanpa hipoksia).`;
  } else if (pO2 >= 60) {
    oxyLabel = 'dengan hipoksemia ringan';
    step4Oxygenation = `PO2 ${pO2.toFixed(1)} mmHg (60–79 mmHg) → Hipoksemia ringan.`;
  } else if (pO2 >= 40) {
    oxyLabel = 'dengan hipoksemia sedang';
    step4Oxygenation = `PO2 ${pO2.toFixed(1)} mmHg (40–59 mmHg) → Hipoksemia sedang.`;
  } else {
    oxyLabel = 'dengan hipoksia berat';
    step4Oxygenation = `PO2 ${pO2.toFixed(1)} mmHg (< 40 mmHg) → Hipoksemia / hipoksia berat (KRITIS).`;
  }

  // Kalium note
  let kaliumNote: string;
  if (kPlus >= 6.0) {
    kaliumNote = `K+ ${kPlus.toFixed(2)} mmol/L — HIPERKALEMIA KRITIS! Cek hemolisis sampel & segera lapor dokter (risiko tall T, QRS melebar, aritmia ventrikular).`;
  } else if (kPlus > 5.5) {
    kaliumNote = `K+ ${kPlus.toFixed(2)} mmol/L — Hiperkalemia (> 5,5 mmol/L). Asidosis mendorong K+ keluar dari sel ke plasma.`;
  } else if (kPlus < 2.5) {
    kaliumNote = `K+ ${kPlus.toFixed(2)} mmol/L — HIPOKALEMIA BERAT (< 2,5 mmol/L). Risiko kelemahan otot, ileus & aritmia (gelombang U menonjol).`;
  } else if (kPlus < 3.5) {
    kaliumNote = `K+ ${kPlus.toFixed(2)} mmol/L — Hipokalemia ringan-sedang (< 3,5 mmol/L). Waspadai depresi gelombang T & gelombang U.`;
  } else {
    kaliumNote = `K+ ${kPlus.toFixed(2)} mmol/L — Dalam batas normal (3,5–5,5 mmol/L).`;
  }

  const finalConclusion =
    primaryLabel.startsWith('Normal')
      ? `Status Asam-Basa Normal ${oxyLabel}`
      : `${primaryLabel} ${compLabel} ${oxyLabel}`;

  const severity: 'normal' | 'warning' | 'critical' =
    pH < 7.2 || pH > 7.6 || pO2 < 50 || kPlus >= 6.0 || kPlus < 2.5
      ? 'critical'
      : phState !== 'normal' || pO2 < 80 || kPlus > 5.5 || kPlus < 3.5
      ? 'warning'
      : 'normal';

  return {
    step1Ph,
    step2Primary,
    step3Compensation,
    step4Oxygenation,
    kaliumNote,
    finalConclusion,
    severity,
  };
}
