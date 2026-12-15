import { BankSoalQuestion } from '../types';

/**
 * Bank Soal Resmi Institut Kesehatan Rajawali Bandung
 * Anatomi dan Fisiologi Saluran Kemih, Keseimbangan Cairan, Elektrolit, dan Asam Basa
 * Disusun oleh: dr. Juwita Ninda Suherman, M.Kes
 * 50 Soal Pilihan Ganda (A–E): 25 Soal Teori (1–25) & 25 Soal Kasus (26–50)
 */
export const BANK_SOAL_RAJAWALI: BankSoalQuestion[] = [
  // BAGIAN A: SOAL TEORI (1-25)
  {
    id: 1,
    category: 'Teori',
    question:
      'Berikut ini yang BUKAN merupakan organ utama sistem urinaria menurut modul adalah…',
    options: ['Ginjal', 'Ureter', 'Kandung kemih', 'Uretra', 'Kelenjar adrenal'],
    correctAnswer: 4,
    explanation:
      'Sistem urinaria terdiri atas empat organ utama: ginjal, ureter, kandung kemih, dan uretra. Kelenjar adrenal memang menjulang di atas setiap ginjal, tetapi bukan bagian dari saluran urine.',
    relatedCaseIds: [25, 26],
  },
  {
    id: 2,
    category: 'Teori',
    question:
      'Unit fungsional terkecil ginjal yang berperan dalam pembentukan urine disebut…',
    options: ['Glomerulus saja', 'Nefron', 'Piramida renalis', 'Kaliks', 'Hilum'],
    correctAnswer: 1,
    explanation:
      'Setiap ginjal memiliki sekitar 1 juta nefron. Glomerulus hanya salah satu bagian nefron, sedangkan piramida renalis, kaliks, dan hilum adalah struktur makroskopis ginjal.',
    relatedCaseIds: [19, 27],
  },
  {
    id: 3,
    category: 'Teori',
    question:
      'Reabsorpsi glukosa, garam, dan air dari urine primer terutama terjadi di…',
    options: [
      'Kapsula Bowman',
      'Lengkung Henle',
      'Tubulus kontortus distal',
      'Tubulus kontortus proksimal',
      'Tubulus kolektivus',
    ],
    correctAnswer: 3,
    explanation:
      'Di tubulus kontortus proksimal, zat yang masih berguna direabsorpsi sehingga urine sekunder memiliki kadar urea lebih tinggi. Kapsula Bowman membungkus glomerulus dan tidak berperan dalam reabsorpsi.',
    relatedCaseIds: [19, 25],
  },
  {
    id: 4,
    category: 'Teori',
    question:
      'Mekanisme alami yang mencegah refluks urine dari kandung kemih ke ureter adalah…',
    options: [
      'Ureter menembus dinding kandung kemih secara oblik',
      'Sfingter uretra interna yang selalu tertutup',
      'Kontraksi terus-menerus otot detrusor',
      'Trigonum kandung kemih',
      'Lapisan fibrosa luar kandung kemih',
    ],
    correctAnswer: 0,
    explanation:
      'Posisi oblik ureter saat menembus dinding kandung kemih berfungsi sebagai katup alami. Saat kandung kemih terisi penuh, ujung distal ureter tertutup sehingga urine tidak mengalir balik ke ginjal.',
    relatedCaseIds: [25],
  },
  {
    id: 5,
    category: 'Teori',
    question: 'Kapasitas normal kandung kemih pada orang dewasa sekitar…',
    options: ['50–100 ml', '900–1.400 ml', '300–500 ml', '1.500–2.000 ml', '2.300 ml'],
    correctAnswer: 2,
    explanation:
      'Kandung kemih dewasa mampu menampung sekitar 300–500 ml urine. Angka 900–1.400 ml adalah produksi urine harian, bukan kapasitas penampungan.',
    relatedCaseIds: [25],
  },
  {
    id: 6,
    category: 'Teori',
    question:
      'Sfingter eksternus uretra yang dapat dikendalikan secara sadar dipersarafi oleh…',
    options: [
      'Nervus pudendus',
      'Nervus pelvikus',
      'Nervus hipogastrikus',
      'Nervus frenikus',
      'Nervus vagus',
    ],
    correctAnswer: 0,
    explanation:
      'Sfingter eksternus terdiri atas otot lurik yang dipersarafi somatik melalui nervus pudendus. Nervus pelvikus berperan pada refleks miksi dan otot detrusor, sedangkan nervus hipogastrikus merupakan persarafan simpatis.',
    relatedCaseIds: [25],
  },
  {
    id: 7,
    category: 'Teori',
    question: 'Volume urine normal orang dewasa per hari adalah…',
    options: ['300–500 ml', '1.500–2.500 ml', '150–250 ml', '2.300–2.500 ml', '900–1.400 ml'],
    correctAnswer: 4,
    explanation:
      'Volume urine normal 900–1.400 ml per hari dipengaruhi suhu, asupan cairan, hormon ADH, dan zat diuretik seperti teh, alkohol, dan kopi.',
    relatedCaseIds: [25, 26],
  },
  {
    id: 8,
    category: 'Teori',
    question: 'Rentang pH urine normal menurut modul adalah…',
    options: ['7,35–7,45', '2,0–4,0', '4,8–7,5', '8,0–9,0', '6,8–7,2'],
    correctAnswer: 2,
    explanation:
      'pH urine normal berkisar 4,8–7,5 dengan rata-rata sekitar 6,0. Rentang 7,35–7,45 adalah pH darah arteri, bukan pH urine.',
    relatedCaseIds: [25, 27],
  },
  {
    id: 9,
    category: 'Teori',
    question:
      'Persentase kalium tubuh yang berada di dalam sel (intraseluler) adalah sekitar…',
    options: ['98%', '2%', '50%', '75%', '15%'],
    correctAnswer: 0,
    explanation:
      'Sekitar 98% kalium berada di intraseluler dan hanya 2% di ekstraseluler. Karena itu, kadar K+ serum tidak mencerminkan seluruh kalium tubuh.',
    relatedCaseIds: [4, 22, 50],
  },
  {
    id: 10,
    category: 'Teori',
    question:
      'Kompartemen cairan tubuh yang memiliki kation utama K+ dan anion utama fosfat adalah…',
    options: [
      'Plasma',
      'Cairan intraseluler',
      'Cairan interstisial',
      'Cairan transeluler',
      'Limfe',
    ],
    correctAnswer: 1,
    explanation:
      'Cairan intraseluler memiliki kation utama K+ dan anion utama fosfat serta protein. Cairan ekstraseluler didominasi Na+ sebagai kation dan Cl− serta HCO3− sebagai anion.',
    relatedCaseIds: [22, 23],
  },
  {
    id: 11,
    category: 'Teori',
    question:
      'Plasma (cairan intravaskular) menyusun sekitar berapa persen dari total air tubuh (TBW)?',
    options: ['15%', '20%', '40%', '5%', '1–2%'],
    correctAnswer: 3,
    explanation:
      'Dari total air tubuh, cairan interstisial sekitar 15%, plasma 5%, dan cairan transeluler 1–2%. Cairan intraseluler sekitar 2/3 TBW atau 40% berat badan.',
    relatedCaseIds: [23, 29],
  },
  {
    id: 12,
    category: 'Teori',
    question: 'Kation utama cairan ekstraseluler adalah…',
    options: [
      'Kalium (K+)',
      'Natrium (Na+)',
      'Kalsium (Ca2+)',
      'Magnesium (Mg2+)',
      'Fosfat (PO4 3−)',
    ],
    correctAnswer: 1,
    explanation:
      'Na+ merupakan kation utama cairan ekstraseluler, sedangkan K+ merupakan kation utama cairan intraseluler.',
    relatedCaseIds: [23],
  },
  {
    id: 13,
    category: 'Teori',
    question:
      'Perpindahan partikel melawan gradien konsentrasi dengan energi ATP, misalnya pompa natrium-kalium, disebut…',
    options: ['Difusi', 'Osmosis', 'Transpor aktif', 'Filtrasi', 'Difusi terfasilitasi'],
    correctAnswer: 2,
    explanation:
      'Transpor aktif bergerak dari konsentrasi rendah ke tinggi dan memerlukan ATP. Difusi dan osmosis tidak memerlukan energi, sedangkan filtrasi digerakkan oleh tekanan hidrostatik.',
    relatedCaseIds: [22, 23],
  },
  {
    id: 14,
    category: 'Teori',
    question: 'Tekanan onkotik berperan dalam…',
    options: [
      'Mendorong cairan keluar dari kapiler',
      'Memindahkan ion melawan gradien konsentrasi',
      'Menentukan laju difusi melalui membran',
      'Menjaga pH darah secara langsung',
      'Menarik air agar tetap berada di intravaskular melalui protein plasma',
    ],
    correctAnswer: 4,
    explanation:
      'Tekanan onkotik ditimbulkan oleh protein plasma yang menahan air di dalam pembuluh darah. Tekanan ini berlawanan dengan tekanan hidrostatik yang mendorong cairan keluar.',
    relatedCaseIds: [29],
  },
  {
    id: 15,
    category: 'Teori',
    question:
      'Saat terjadi kekurangan cairan, hormon yang meningkat dan memperbesar reabsorpsi air di ginjal adalah…',
    options: ['ANP', 'ADH (vasopresin)', 'Hormon paratiroid (PTH)', 'Kalsitonin', 'Insulin'],
    correctAnswer: 1,
    explanation:
      'ADH dilepaskan dari hipofisis posterior dan meningkatkan permeabilitas duktus koligens terhadap air. ANP bekerja berlawanan saat terjadi kelebihan cairan.',
    relatedCaseIds: [23],
  },
  {
    id: 16,
    category: 'Teori',
    question: 'Atrial natriuretic peptide (ANP) dilepaskan sebagai respons terhadap…',
    options: [
      'Penurunan volume plasma',
      'Peregangan atrium kanan akibat peningkatan venous return',
      'Peningkatan kadar aldosteron',
      'Penurunan tekanan darah sistemik',
      'Peningkatan asupan kalium',
    ],
    correctAnswer: 1,
    explanation:
      'Peningkatan volume plasma meregangkan atrium kanan sehingga ANP dilepaskan. ANP menekan aldosteron, sehingga ekskresi natrium dan air meningkat.',
    relatedCaseIds: [23, 29],
  },
  {
    id: 17,
    category: 'Teori',
    question:
      'Setiap kenaikan atau penurunan berat badan 1 kg setara dengan perubahan cairan tubuh sebanyak…',
    options: ['1 liter', '100 ml', '500 ml', '2 liter', '1,5 liter'],
    correctAnswer: 0,
    explanation:
      'Perubahan berat badan 1 kg setara dengan penambahan atau pengurangan 1 liter cairan. Angka ini digunakan untuk memantau status hidrasi pasien.',
    relatedCaseIds: [23],
  },
  {
    id: 18,
    category: 'Teori',
    question: 'Gambaran EKG yang paling khas pada hipokalemia adalah…',
    options: [
      'Gelombang T tinggi dan runcing disertai QRS melebar',
      'Interval PR memanjang disertai gelombang P datar',
      'Elevasi segmen ST yang tajam',
      'Gelombang Q yang dalam dan lebar',
      'Depresi gelombang T dan segmen ST disertai gelombang U yang menonjol',
    ],
    correctAnswer: 4,
    explanation:
      'Pada hipokalemia terjadi depresi gelombang T, depresi segmen ST, dan munculnya gelombang U yang menonjol. Gelombang T tinggi dan QRS melebar merupakan gambaran hiperkalemia.',
    relatedCaseIds: [22],
  },
  {
    id: 19,
    category: 'Teori',
    question: 'Perubahan EKG yang paling khas pada hiperkalemia adalah…',
    options: [
      'Gelombang T tinggi dan runcing (tall T) disertai QRS melebar',
      'Depresi gelombang T disertai gelombang U menonjol',
      'Depresi segmen ST disertai gelombang U',
      'Gelombang T datar dengan segmen ST naik',
      'Gelombang U negatif yang dalam',
    ],
    correctAnswer: 0,
    explanation:
      'Hiperkalemia menyebabkan gelombang T tinggi dan runcing, interval PR memanjang, gelombang P mendatar atau hilang, dan kompleks QRS melebar. Gambaran ini dapat berkembang menjadi aritmia ventrikular.',
    relatedCaseIds: [22, 50],
  },
  {
    id: 20,
    category: 'Teori',
    question:
      'Manifestasi klinis yang paling sesuai dengan hiponatremia (Na+ < 135 mEq/L) adalah…',
    options: [
      'Haus berlebihan dan mukosa kering',
      'Oliguria dan turgor kulit buruk',
      'Depresi napas dan hipotensi berat',
      'Kram perut, mual, muntah, dan hipotensi postural',
      'Mukosa kering dengan demam tinggi',
    ],
    correctAnswer: 3,
    explanation:
      'Hiponatremia menimbulkan kram perut, mual, diare, muntah, hipotensi postural, nadi cepat, dan konvulsi. Haus berlebihan dan mukosa kering lebih khas pada hipernatremia.',
    relatedCaseIds: [23],
  },
  {
    id: 21,
    category: 'Teori',
    question: 'Gejala khas hipokalsemia adalah…',
    options: [
      'Henti jantung dan letargi',
      'Depresi napas dan refleks menurun',
      'Parestesia, refleks hiperaktif, dan tetani',
      'Haus berlebihan dan oliguria',
      'Ileus paralitik dan respiratory arrest',
    ],
    correctAnswer: 2,
    explanation:
      'Hipokalsemia (< 4,3 mEq/L) menimbulkan penurunan sensasi, parestesia, refleks hiperaktif, dan tetani. Depresi napas dan refleks yang menurun lebih khas pada hipermagnesemia.',
    relatedCaseIds: [22, 23],
  },
  {
    id: 22,
    category: 'Teori',
    question: 'Menurut definisi, asam adalah zat yang…',
    options: [
      'Menerima ion H+ dari larutan',
      'Menghasilkan ion OH− dalam larutan',
      'Membentuk HCO3− di dalam darah',
      'Mendonorkan ion H+',
      'Mengikat CO2 di dalam paru-paru',
    ],
    correctAnswer: 3,
    explanation:
      'Asam adalah donor H+, sedangkan basa adalah akseptor atau penerima H+. Contoh basa adalah natrium hidroksida, kalium hidroksida, dan amonia.',
    relatedCaseIds: [24],
  },
  {
    id: 23,
    category: 'Teori',
    question: 'Kondisi asidosis pada darah arteri terjadi bila pH…',
    options: ['Di atas 7,45', 'Antara 7,35 dan 7,45', 'Di bawah 7,35', 'Di bawah 7,00', 'Di atas 7,70'],
    correctAnswer: 2,
    explanation:
      'Rentang pH arteri normal 7,35–7,45. pH di bawah 7,35 disebut asidosis dan pH di atas 7,45 disebut alkalosis. Rentang 7,0–7,70 adalah batas yang masih dapat ditoleransi kehidupan.',
    relatedCaseIds: [24],
  },
  {
    id: 24,
    category: 'Teori',
    question:
      'Organ yang mengatur pembuangan CO2 dan merespons gangguan asam basa dalam hitungan menit adalah…',
    options: ['Ginjal', 'Hepar', 'Kelenjar adrenal', 'Paru-paru', 'Pankreas'],
    correctAnswer: 3,
    explanation:
      'Paru-paru mengatur pembuangan CO2 dengan mengubah kecepatan dan kedalaman napas, dan bekerja dalam hitungan menit. Ginjal bekerja lebih lambat, sedangkan hepar berperan dalam metabolisme protein.',
    relatedCaseIds: [24],
  },
  {
    id: 25,
    category: 'Teori',
    question: 'Ginjal mengatur keseimbangan asam basa dengan kecepatan…',
    options: [
      'Sangat cepat (hitungan detik) melalui buffer',
      'Hitungan menit melalui pernapasan',
      'Tidak berpengaruh pada pH darah',
      'Hanya saat pH urine di atas 7,5',
      'Lambat (beberapa jam hingga hari), tetapi paling tuntas',
    ],
    correctAnswer: 4,
    explanation:
      'Ginjal mengekskresikan H+ dan mereabsorpsi atau membentuk HCO3− baru. Prosesnya paling tuntas tetapi membutuhkan waktu beberapa jam hingga hari. Sistem buffer bekerja dalam hitungan detik dan paru dalam hitungan menit.',
    relatedCaseIds: [19, 24],
  },

  // BAGIAN B: SOAL KASUS (26-50)
  {
    id: 26,
    category: 'Kasus',
    question:
      'Pasien laki-laki 45 tahun dengan diabetes melitus tidak terkontrol datang dengan napas cepat dan dalam. Hasil AGD: pH 7,18; PCO2 24 mmHg; HCO3− 10 mEq/L; PO2 95 mmHg. Interpretasi yang paling tepat adalah…',
    options: [
      'Alkalosis metabolik terkompensasi penuh',
      'Asidosis metabolik dengan kompensasi respiratorik (PCO2 turun)',
      'Asidosis respiratorik terkompensasi penuh',
      'Alkalosis respiratorik belum terkompensasi',
      'Asidosis metabolik dengan hiperkapnia',
    ],
    correctAnswer: 1,
    explanation:
      'pH 7,18 menunjukkan asidosis. HCO3− 10 mEq/L turun searah dengan pH, sehingga gangguan primernya metabolik. PCO2 24 mmHg yang turun adalah kompensasi paru. Karena pH masih jauh dari normal, menurut kriteria modul kompensasinya sebagian. PO2 normal, tidak ada hipoksemia.',
    relatedCaseIds: [18, 24],
  },
  {
    id: 27,
    category: 'Kasus',
    question:
      'Pasien perempuan 28 tahun mengalami cemas berat dan hiperventilasi. Hasil AGD: pH 7,52; PCO2 30 mmHg; HCO3− 22 mEq/L; PO2 98 mmHg. Kesimpulan yang tepat adalah…',
    options: [
      'Alkalosis respiratorik belum terkompensasi tanpa hipoksia',
      'Asidosis metabolik terkompensasi sebagian',
      'Alkalosis metabolik terkompensasi penuh',
      'Asidosis respiratorik dengan hipoksia',
      'Keadaan normal tanpa gangguan asam basa',
    ],
    correctAnswer: 0,
    explanation:
      'pH 7,52 di atas 7,45 menunjukkan alkalosis. PCO2 30 mmHg yang rendah berlawanan arah dengan pH, sehingga gangguan primernya respiratorik. HCO3− 22 mEq/L masih normal, artinya ginjal belum mulai mengompensasi. PO2 normal.',
    relatedCaseIds: [24],
  },
  {
    id: 28,
    category: 'Kasus',
    question:
      'Pasien penyakit paru obstruktif kronik (PPOK) mengalami sesak berat. Hasil AGD: pH 7,30; PCO2 62 mmHg; HCO3− 26 mEq/L; PO2 60 mmHg. Interpretasi yang paling tepat adalah…',
    options: [
      'Asidosis metabolik terkompensasi penuh tanpa hipoksemia',
      'Alkalosis respiratorik dengan hipoksemia',
      'Alkalosis metabolik belum terkompensasi',
      'Asidosis respiratorik belum terkompensasi disertai hipoksemia',
      'Asidosis respiratorik terkompensasi penuh tanpa hipoksemia',
    ],
    correctAnswer: 3,
    explanation:
      'pH 7,30 menunjukkan asidosis. PCO2 62 mmHg yang tinggi berlawanan arah dengan pH, sehingga gangguan primernya respiratorik akibat hipoventilasi. HCO3− 26 mEq/L belum meningkat jelas, sehingga kompensasi ginjal belum berjalan. PO2 60 mmHg menunjukkan hipoksemia.',
    relatedCaseIds: [24],
  },
  {
    id: 29,
    category: 'Kasus',
    question:
      'Pasien dengan muntah berkepanjangan memiliki hasil AGD: pH 7,48; PCO2 50 mmHg; HCO3− 32 mEq/L; PO2 100 mmHg. Interpretasi yang paling tepat adalah…',
    options: [
      'Asidosis metabolik terkompensasi sebagian',
      'Alkalosis respiratorik terkompensasi penuh',
      'Asidosis respiratorik belum terkompensasi',
      'Keadaan normal',
      'Alkalosis metabolik dengan kompensasi respiratorik sebagian',
    ],
    correctAnswer: 4,
    explanation:
      'pH 7,48 di atas 7,45 menunjukkan alkalosis. HCO3− 32 mEq/L naik searah pH, sehingga gangguan primernya metabolik. PCO2 50 mmHg yang naik adalah kompensasi paru. pH belum mendekati normal, sehingga kompensasinya sebagian.',
    relatedCaseIds: [24],
  },
  {
    id: 30,
    category: 'Kasus',
    question:
      'Pasien dipasang selang nasogastrik (NGT) dengan penyedotan lambung selama tiga hari. Hasil: Na+ 138 mEq/L; K+ 2,9 mEq/L; Cl− 88 mEq/L; pH 7,52; PCO2 48 mmHg; HCO3− 34 mEq/L. Gangguan yang paling tepat adalah…',
    options: [
      'Asidosis respiratorik disertai hiperkalemia',
      'Alkalosis metabolik disertai hipokalemia dan hipokloremia',
      'Alkalosis respiratorik murni',
      'Asidosis metabolik disertai hipernatremia',
      'Hiperkalemia dengan asidosis laktat',
    ],
    correctAnswer: 1,
    explanation:
      'pH 7,52 menunjukkan alkalosis dan HCO3− 34 mEq/L naik searah pH, sehingga metabolik. Penyedotan lambung menyebabkan kehilangan H+, Cl−, dan K+. PCO2 48 mmHg merupakan kompensasi paru. Pola ini sesuai dengan penyebab alkalosis metabolik akibat NGT pada modul.',
    relatedCaseIds: [22, 24],
  },
  {
    id: 31,
    category: 'Kasus',
    question:
      'Pasien diare berat selama dua hari dan hanya minum air putih dalam jumlah banyak. Hasil laboratorium: Na+ 128 mEq/L; K+ 4,0 mEq/L. Gangguan elektrolit yang paling tepat adalah…',
    options: [
      'Hipernatremia',
      'Hipokalemia',
      'Hiperkalemia',
      'Tidak ada gangguan elektrolit',
      'Hiponatremia',
    ],
    correctAnswer: 4,
    explanation:
      'Na+ 128 mEq/L berada di bawah 135 mEq/L sehingga termasuk hiponatremia. Kadar K+ 4,0 mEq/L masih dalam rentang normal 3,5–5,5 mEq/L.',
    relatedCaseIds: [23],
  },
  {
    id: 32,
    category: 'Kasus',
    question:
      'Pasien gagal ginjal dengan K+ 6,8 mEq/L. EKG menunjukkan gelombang T tinggi dan runcing serta kompleks QRS melebar. Risiko yang paling mengancam pada pasien ini adalah…',
    options: [
      'Aritmia ventrikular hingga henti jantung',
      'Ileus paralitik akibat hipokalemia',
      'Tetani akibat hipokalsemia',
      'Hipotensi postural akibat hiponatremia',
      'Respiratory arrest akibat hipermagnesemia',
    ],
    correctAnswer: 0,
    explanation:
      'K+ 6,8 mEq/L termasuk hiperkalemia (> 5,5 mEq/L). Gelombang T tinggi dan QRS melebar merupakan perubahan EKG hiperkalemia yang dapat berlanjut menjadi aritmia ventrikular dan henti jantung.',
    relatedCaseIds: [22, 50],
  },
  {
    id: 33,
    category: 'Kasus',
    question:
      'Sampel darah pasien yang tidak bergejala menunjukkan K+ 7,2 mEq/L. Pemeriksaan ulang dengan teknik pengambilan yang benar menunjukkan K+ 4,1 mEq/L. Penyebab paling mungkin dari hasil awal adalah…',
    options: [
      'Hiperkalemia sebenarnya akibat gagal ginjal',
      'Hipokalemia akibat pemakaian diuretik',
      'Hemolisis sampel akibat kesalahan teknik pengambilan',
      'Asidosis metabolik berat',
      'Pergeseran kalium akibat latihan berat',
    ],
    correctAnswer: 2,
    explanation:
      'Kesalahan teknis berupa darah lisis dapat melepaskan kalium dari sel darah merah sehingga hasil K+ tampak tinggi. Pasien yang tidak bergejala dan hasil ulang yang normal mendukung hiperkalemia semu akibat sampel.',
    relatedCaseIds: [4, 22],
  },
  {
    id: 34,
    category: 'Kasus',
    question:
      'Pasien gagal ginjal kronik dengan asidosis metabolik memiliki K+ 5,9 mEq/L, pH 7,27, dan HCO3− 14 mEq/L. Mekanisme utama peningkatan kalium pada pasien ini adalah…',
    options: [
      'Asupan kalium yang sangat rendah',
      'Diuresis berlebihan akibat furosemid',
      'Pemberian insulin yang berlebihan',
      'Gangguan ekskresi kalium oleh ginjal dan pergeseran K+ keluar sel akibat asidosis',
      'Alkalosis metabolik yang menarik K+ ke plasma',
    ],
    correctAnswer: 3,
    explanation:
      'Ginjal berperan utama dalam pembuangan kalium, sehingga gagal ginjal menurunkan ekskresi K+. Asidosis metabolik juga menggeser K+ dari intraseluler ke plasma. Kedua mekanisme ini menjelaskan hiperkalemia pada pasien tersebut.',
    relatedCaseIds: [19, 22, 24],
  },
  {
    id: 35,
    category: 'Kasus',
    question:
      'Pasien dengan diare kronis memiliki hasil AGD: pH 7,38; PCO2 30 mmHg; HCO3− 15 mEq/L; PO2 96 mmHg. Interpretasi yang paling tepat adalah…',
    options: [
      'Asidosis metabolik terkompensasi penuh',
      'Asidosis metabolik belum terkompensasi',
      'Alkalosis respiratorik terkompensasi sebagian',
      'Asidosis respiratorik terkompensasi penuh',
      'Normal, tanpa gangguan asam basa',
    ],
    correctAnswer: 0,
    explanation:
      'HCO3− 15 mEq/L turun, sementara pH 7,38 berada dalam rentang normal. Gangguan primernya asidosis metabolik, dan kompensasinya sudah mendekati normal menurut kriteria modul. PCO2 30 mmHg yang turun adalah kompensasi paru. Diare berat merupakan penyebab asidosis metabolik.',
    relatedCaseIds: [24],
  },
  {
    id: 36,
    category: 'Kasus',
    question:
      'Pasien dengan syok berat memiliki hasil AGD: pH 7,15; PCO2 20 mmHg; HCO3− 8 mEq/L. Penyebab asidosis yang paling mungkin adalah…',
    options: [
      'Muntah berkepanjangan',
      'Asidosis laktat akibat syok',
      'Hiperventilasi akibat cemas',
      'Overdosis narkotika',
      'Penyedotan lambung melalui NGT',
    ],
    correctAnswer: 1,
    explanation:
      'pH 7,15 dan HCO3− 8 mEq/L menunjukkan asidosis metabolik. PCO2 20 mmHg adalah kompensasi paru. Asidosis laktat akibat syok merupakan penyebab asidosis metabolik pada modul. Muntah dan penyedotan lambung menyebabkan alkalosis metabolik.',
    relatedCaseIds: [24],
  },
  {
    id: 37,
    category: 'Kasus',
    question:
      'Pasien hiperkalemia (K+ 6,4 mEq/L) diberi insulin dan glukosa intravena. Satu jam kemudian K+ menjadi 3,4 mEq/L tanpa perubahan jumlah total kalium. Mekanisme penurunan kalium ini adalah…',
    options: [
      'Pergeseran K+ dari plasma masuk ke dalam sel',
      'Peningkatan ekskresi kalium oleh ginjal',
      'Penurunan absorpsi kalium di usus',
      'Kehilangan kalium melalui keringat',
      'Hemolisis sampel darah',
    ],
    correctAnswer: 0,
    explanation:
      'Insulin dan glukosa mendorong K+ masuk ke dalam sel sehingga kadar serum turun tanpa mengubah total kalium tubuh. Hal serupa terjadi pada hiperinsulinemia dan pemberian salbutamol, yang dapat menyebabkan hipokalemia.',
    relatedCaseIds: [22],
  },
  {
    id: 38,
    category: 'Kasus',
    question:
      'Pasien hipoparatiroid mengeluh kesemutan di jari dan sekitar mulut serta kram otot. Hasil laboratorium Ca2+ 3,8 mEq/L. Tindakan yang paling tepat adalah…',
    options: [
      'Pemberian natrium bikarbonat untuk mengoreksi asidosis',
      'Pembatasan cairan secara ketat',
      'Pemberian KCl intravena',
      'Hemodialisis segera tanpa evaluasi',
      'Pemberian kalsium intravena dan pencegahan cedera akibat tetani',
    ],
    correctAnswer: 4,
    explanation:
      'Ca2+ 3,8 mEq/L berada di bawah 4,3 mEq/L sehingga termasuk hipokalsemia. Tatalaksananya berupa kalsium intravena serta pencegahan cedera akibat parestesia atau tetani.',
    relatedCaseIds: [22, 23],
  },
  {
    id: 39,
    category: 'Kasus',
    question:
      'Pasien gagal ginjal yang mendapat magnesium intravena menunjukkan refleks tendon menurun dan napas dangkal. Hasil laboratorium Mg2+ 3,4 mg/dL. Tindakan awal yang sesuai adalah…',
    options: [
      'Pemberian KCl intravena',
      'Pemberian natrium bikarbonat',
      'Diet tinggi magnesium',
      'Pemberian diuretik hemat kalium',
      'Pemberian kalsium glukonat serta pemantauan refleks dan pernapasan',
    ],
    correctAnswer: 4,
    explanation:
      'Kadar Mg2+ di atas 2,5 mg/dL termasuk hipermagnesemia dan dapat menekan refleks serta pernapasan. Tatalaksana pada modul mencakup kalsium glukonat, furosemid, hemodialisis, dan pemantauan refleks serta napas dangkal.',
    relatedCaseIds: [19, 22],
  },
  {
    id: 40,
    category: 'Kasus',
    question:
      'Pasien dengan diare dan demam tinggi mengeluh haus berlebihan, mukosa mulut kering, dan produksi urine sedikit. Hasil laboratorium Na+ 152 mEq/L. Intervensi keperawatan yang sesuai adalah…',
    options: [
      'Membatasi seluruh asupan cairan',
      'Memberikan natrium intravena dosis tinggi',
      'Memberikan diuretik loop secara rutin',
      'Memberikan cairan oral dengan interval teratur',
      'Menunda pemeriksaan ulang elektrolit',
    ],
    correctAnswer: 3,
    explanation:
      'Na+ 152 mEq/L di atas 145 mEq/L termasuk hipernatremia dengan tanda haus berlebihan, mukosa kering, dan oliguria. Intervensi yang sesuai adalah pemberian cairan oral dengan interval teratur, disertai pemantauan kadar Na+.',
    relatedCaseIds: [23],
  },
  {
    id: 41,
    category: 'Kasus',
    question:
      'Pasien yang akan menjalani hemodialisis memiliki K+ 6,53 mmol/L, Na+ 137 mmol/L, dan Cl− 102,7 mmol/L. Risiko utama yang harus diwaspadai pada fase pre-HD adalah…',
    options: [
      'Tetani akibat hipokalsemia',
      'Ketoasidosis diabetikum',
      'Hipernatremia berat',
      'Aritmia dan henti jantung',
      'Alkalosis respiratorik',
    ],
    correctAnswer: 3,
    explanation:
      'K+ 6,53 mmol/L di atas nilai normal 3,5–5,5 mmol/L. Hiperkalemia dapat menimbulkan perubahan EKG dan aritmia ventrikular hingga henti jantung. Na+ dan Cl− berada dalam rentang normal.',
    relatedCaseIds: [19, 22, 50],
  },
  {
    id: 42,
    category: 'Kasus',
    question:
      'Setelah hemodialisis, hasil laboratorium pasien adalah K+ 4,25 mmol/L; Na+ 141,0 mmol/L; Cl− 109,5 mmol/L. Pernyataan yang paling tepat adalah…',
    options: [
      'Kalium post-HD masih di atas 5,5 mmol/L',
      'Natrium post-HD berada di bawah 135 mmol/L',
      'Natrium pre-HD berada di atas 147 mmol/L',
      'Kalium pre-HD berada dalam rentang normal',
      'Kalium post-HD 4,25 mmol/L berada dalam rentang normal (3,5–5,5)',
    ],
    correctAnswer: 4,
    explanation:
      'K+ 4,25 mmol/L berada dalam rentang normal 3,5–5,5 mmol/L, turun dari 6,53 mmol/L sebelum HD. Na+ 141,0 mmol/L juga normal. Cl− 109,5 mmol/L berada di atas rentang normal 95–105 mmol/L dan perlu dinilai lebih lanjut.',
    relatedCaseIds: [19, 22],
  },
  {
    id: 43,
    category: 'Kasus',
    question:
      'Pasien dengan overdosis narkotika mengalami penurunan kesadaran dan napas lambat. Hasil AGD: pH 7,22; PCO2 66 mmHg; HCO3− 27 mEq/L; PO2 80 mmHg. Mekanisme utama gangguan asam basa pada pasien ini adalah…',
    options: [
      'Hiperventilasi akibat kecemasan berat',
      'Hipoventilasi akibat depresi pusat napas sehingga CO2 tertahan',
      'Muntah berkepanjangan yang kehilangan H+',
      'Diare berat yang kehilangan HCO3−',
      'Penyedotan lambung yang kehilangan Cl−',
    ],
    correctAnswer: 1,
    explanation:
      'Narkotika menekan pusat napas sehingga terjadi hipoventilasi. CO2 tertahan, H2CO3 meningkat, dan H+ naik, sehingga terjadi asidosis respiratorik. HCO3− 27 mEq/L belum meningkat jelas, sehingga kompensasi ginjal belum berjalan.',
    relatedCaseIds: [24],
  },
  {
    id: 44,
    category: 'Kasus',
    question:
      'Pasien dengan overdosis aspirin mengalami napas cepat dan dalam. Hasil AGD: pH 7,52; PCO2 24 mmHg; HCO3− 18 mEq/L; PO2 100 mmHg. Interpretasi yang paling tepat adalah…',
    options: [
      'Alkalosis respiratorik terkompensasi sebagian (HCO3− turun)',
      'Alkalosis metabolik belum terkompensasi',
      'Asidosis respiratorik terkompensasi penuh',
      'Asidosis metabolik dengan hipoksemia',
      'Keadaan normal',
    ],
    correctAnswer: 0,
    explanation:
      'pH 7,52 di atas 7,45 menunjukkan alkalosis. PCO2 24 mmHg yang rendah berlawanan arah dengan pH, sehingga gangguan primernya respiratorik akibat hiperventilasi. HCO3− 18 mEq/L yang turun adalah kompensasi ginjal. pH belum mendekati normal, sehingga kompensasinya sebagian.',
    relatedCaseIds: [24],
  },
  {
    id: 45,
    category: 'Kasus',
    question:
      'Sampel darah arteri untuk AGD dibiarkan pada suhu ruang lebih dari 30 menit sebelum dianalisis. Perubahan yang paling mungkin terjadi pada hasil adalah…',
    options: [
      'PO2 dan pH meningkat karena paparan udara',
      'Hanya kadar bikarbonat yang berubah',
      'Tidak ada perubahan karena tabung tertutup rapat',
      'PO2 menurun dan pH cenderung turun akibat metabolisme sel yang berlanjut',
      'Kadar K+ menurun karena pengendapan alami',
    ],
    correctAnswer: 3,
    explanation:
      'Sel darah dalam sampel tetap menggunakan O2 dan memproduksi CO2 serta asam laktat. Akibatnya PO2 menurun dan pH cenderung turun, sedangkan PCO2 dapat meningkat. Karena itu sampel AGD harus dianalisis segera atau disimpan sesuai prosedur laboratorium.',
    relatedCaseIds: [9, 24],
  },
  {
    id: 46,
    category: 'Kasus',
    question:
      'Hasil laboratorium kalsium total seorang pasien adalah 2,25 mmol/L. Jika dikonversi ke satuan mEq/L, nilainya adalah…',
    options: ['2,25 mEq/L', '1,125 mEq/L', '4,5 mEq/L', '9 mEq/L', '0,5 mEq/L'],
    correctAnswer: 2,
    explanation:
      'Kalsium merupakan ion divalen (Ca2+), sehingga 1 mmol setara dengan 2 mEq. Maka 2,25 mmol/L × 2 = 4,5 mEq/L, yang berada dalam rentang normal kalsium menurut modul (4–5 mEq/L). Pada ion monovalen seperti Na+ dan K+, 1 mmol setara dengan 1 mEq.',
    relatedCaseIds: [22, 23],
  },
  {
    id: 47,
    category: 'Kasus',
    question:
      'Pasien gagal ginjal dengan K+ 6,2 mEq/L, pH 7,22, dan gambaran EKG berupa gelombang T tinggi. Tindakan awal untuk melindungi membran jantung adalah…',
    options: [
      'Pemberian diuretik hemat kalium',
      'Pemberian KCl intravena',
      'Pemberian kalsium glukonat',
      'Pembatasan cairan secara total',
      'Pemberian natrium bikarbonat sebagai satu-satunya terapi',
    ],
    correctAnswer: 2,
    explanation:
      'Kalsium glukonat menstabilkan membran jantung terhadap efek hiperkalemia. Insulin dan glukosa, natrium bikarbonat, diuresis, dan hemodialisis dapat diberikan untuk menurunkan kadar kalium. KCl dan diuretik hemat kalium justru meningkatkan atau mempertahankan kalium.',
    relatedCaseIds: [22, 50],
  },
  {
    id: 48,
    category: 'Kasus',
    question:
      'Pasien dengan hasil AGD: pH 7,30; PCO2 58 mmHg; HCO3− 28 mEq/L. Interpretasi yang paling tepat adalah…',
    options: [
      'Alkalosis metabolik terkompensasi penuh',
      'Asidosis respiratorik dengan kompensasi ginjal yang sedang berjalan',
      'Asidosis metabolik terkompensasi penuh',
      'Alkalosis respiratorik belum terkompensasi',
      'Keadaan normal',
    ],
    correctAnswer: 1,
    explanation:
      'pH 7,30 menunjukkan asidosis. PCO2 58 mmHg yang tinggi berlawanan arah dengan pH, sehingga gangguan primernya respiratorik. HCO3− 28 mEq/L sedikit di atas normal menunjukkan ginjal mulai meningkatkan HCO3−. pH belum mendekati normal, sehingga kompensasinya sebagian.',
    relatedCaseIds: [24],
  },
  {
    id: 49,
    category: 'Kasus',
    question:
      'Pasien dengan terapi diuretik furosemid jangka panjang memiliki hasil: pH 7,49; PCO2 44 mmHg; HCO3− 31 mEq/L; Na+ 134 mEq/L; K+ 3,1 mEq/L; Cl− 92 mEq/L. Interpretasi yang paling tepat adalah…',
    options: [
      'Asidosis metabolik disertai hiperkalemia',
      'Alkalosis respiratorik disertai hipernatremia',
      'Alkalosis metabolik disertai hipokalemia, hipokloremia, dan hiponatremia ringan',
      'Asidosis respiratorik tanpa gangguan elektrolit',
      'Keadaan normal dengan hipokalemia ringan',
    ],
    correctAnswer: 2,
    explanation:
      'pH 7,49 menunjukkan alkalosis dan HCO3− 31 mEq/L naik searah pH, sehingga gangguan primernya metabolik. PCO2 44 mmHg merupakan kompensasi. Diuretik menyebabkan kehilangan Na+, K+, dan Cl− melalui urine. Na+ 134 (< 135), K+ 3,1 (< 3,5), dan Cl− 92 (< 95) berada di bawah nilai normal.',
    relatedCaseIds: [22, 23, 24],
  },
  {
    id: 50,
    category: 'Kasus',
    question:
      'Pasien dengan hasil AGD dalam batas normal (pH 7,41; PCO2 40 mmHg; HCO3− 24 mEq/L; PO2 95 mmHg), tetapi K+ 2,9 mEq/L dan mengeluh kelemahan otot. Pernyataan yang paling tepat adalah…',
    options: [
      'Hasil AGD normal berarti pemeriksaan elektrolit tidak diperlukan',
      'Kelemahan otot pada pasien ini pasti disebabkan asidosis',
      'AGD normal tidak menyingkirkan gangguan elektrolit, dan hipokalemia perlu ditangani',
      'Hipokalemia tidak berpengaruh pada otot dan jantung',
      'Kalium 2,9 mEq/L termasuk hiperkalemia ringan',
    ],
    correctAnswer: 2,
    explanation:
      'AGD menilai pH, PCO2, HCO3−, dan PO2, sedangkan kadar elektrolit perlu pemeriksaan tersendiri. K+ 2,9 mEq/L termasuk hipokalemia ringan (2,5–3,5 mEq/L) dan dapat menyebabkan kelemahan otot, malaise, atau mialgia sehingga perlu ditangani.',
    relatedCaseIds: [22, 24],
  },
];
