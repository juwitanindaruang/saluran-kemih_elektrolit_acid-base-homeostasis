import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  GraduationCap,
  X,
} from 'lucide-react';
import { BANK_SOAL_RAJAWALI } from '../data/bankSoalRajawali';
import {
  interpretAgd4Steps,
  LEARNING_SLIDES,
  OFFICIAL_AGD_CASES,
} from '../data/learningContent';

interface LearningCenterModalProps {
  isOpen: boolean;
  bankSoalSolved: Record<number, boolean>;
  onClose: () => void;
  onSolveBankSoal: (questionId: number, isCorrect: boolean) => void;
  onOpenCase: (caseId: number) => void;
}

export const LearningCenterModal: React.FC<LearningCenterModalProps> = ({
  isOpen,
  bankSoalSolved,
  onClose,
  onSolveBankSoal,
  onOpenCase,
}) => {
  const [activeTab, setActiveTab] = useState<'slides' | 'agd' | 'banksoal'>(
    'slides'
  );
  const [selectedPart, setSelectedPart] = useState<string>('Semua');

  // AGD Interactive Simulator State
  const [pH, setPH] = useState(7.28);
  const [pCO2, setPCO2] = useState(20);
  const [hco3, setHco3] = useState(9);
  const [pO2, setPO2] = useState(100);
  const [kPlus, setKPlus] = useState(5.8);
  const [activePresetId, setActivePresetId] = useState<string>('agd-2');

  // Bank Soal State
  const [bankFilter, setBankFilter] = useState<'Semua' | 'Teori' | 'Kasus'>(
    'Semua'
  );
  const [bankIndex, setBankIndex] = useState(0);
  const [pickedAnswers, setPickedAnswers] = useState<Record<number, number>>({});

  const parts = useMemo(() => {
    const unique = Array.from(new Set(LEARNING_SLIDES.map((s) => s.part)));
    return ['Semua', ...unique];
  }, []);

  const visibleSlides = useMemo(() => {
    if (selectedPart === 'Semua') return LEARNING_SLIDES;
    return LEARNING_SLIDES.filter((s) => s.part === selectedPart);
  }, [selectedPart]);

  const filteredBank = useMemo(() => {
    if (bankFilter === 'Semua') return BANK_SOAL_RAJAWALI;
    return BANK_SOAL_RAJAWALI.filter((q) => q.category === bankFilter);
  }, [bankFilter]);

  const agdResult = useMemo(
    () => interpretAgd4Steps(pH, pCO2, hco3, pO2, kPlus),
    [pH, pCO2, hco3, pO2, kPlus]
  );

  if (!isOpen) return null;

  const currentBankQ = filteredBank[bankIndex] || filteredBank[0];
  const currentPicked =
    currentBankQ !== undefined ? pickedAnswers[currentBankQ.id] : undefined;

  const solvedCount = Object.values(bankSoalSolved).filter(Boolean).length;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 p-3 sm:p-5">
      <div className="relative flex flex-col w-full max-w-5xl max-h-[92vh] rounded-2xl bg-[#F8FAFC] text-slate-900 shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header with Official IKes Rajawali Logo */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 bg-[#0B2545] text-white shrink-0">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src="/assets/aistudio/image_01bd58a6.png"
              alt="Logo Institut Kesehatan Rajawali Bandung"
              className="h-11 w-11 rounded-full bg-white p-0.5 object-contain shrink-0"
            />
            <div className="min-w-0">
              <div className="text-xs text-teal-300 font-medium truncate">
                Institut Kesehatan Rajawali Bandung · dr. Juwita Ninda Suherman,
                M.Kes, AIFO (K)
              </div>
              <h2 className="text-base sm:text-lg font-bold truncate">
                Ruang Belajar ATLM — Saluran Kemih, Cairan, Elektrolit & Asam Basa
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center h-9 w-9 rounded-lg bg-white/10 hover:bg-red-600 text-white transition shrink-0"
            aria-label="Tutup Ruang Belajar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 px-5 py-3 bg-white border-b border-slate-200 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('slides')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              activeTab === 'slides'
                ? 'bg-[#0B2545] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Modul & 60 Slide PPT
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('agd')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              activeTab === 'agd'
                ? 'bg-[#0B2545] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Activity className="w-4 h-4" />
            Simulator AGD 4-Langkah
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('banksoal')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              activeTab === 'banksoal'
                ? 'bg-[#0B2545] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            Bank Soal Resmi ({solvedCount}/50)
          </button>
        </div>

        {/* TAB 1: MODUL & 60 SLIDE PPT */}
        {activeTab === 'slides' && (
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {parts.map((part) => (
                <button
                  key={part}
                  type="button"
                  onClick={() => setSelectedPart(part)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    selectedPart === part
                      ? 'bg-teal-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {part}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {visibleSlides.map((slide) => (
                <article
                  key={slide.id}
                  className="p-5 rounded-xl bg-white border border-slate-200 space-y-3"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs font-semibold text-teal-700">
                      {slide.part} · {slide.slideNumber}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {slide.relatedCaseIds.map((cid) => (
                        <button
                          key={cid}
                          type="button"
                          onClick={() => onOpenCase(cid)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2545] hover:text-teal-700 bg-slate-100 hover:bg-teal-50 px-2.5 py-1 rounded-md transition"
                        >
                          <FlaskConical className="w-3 h-3" />
                          Latih Kasus #{cid}
                        </button>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">
                    {slide.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {slide.summary}
                  </p>

                  <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                    {slide.bullets.map((b, i) => (
                      <li key={i} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>

                  {slide.table && (
                    <div className="overflow-x-auto pt-2">
                      <table className="w-full text-xs sm:text-sm border border-slate-200 rounded-lg overflow-hidden">
                        <thead className="bg-slate-50 text-slate-700">
                          <tr>
                            {slide.table.headers.map((h, i) => (
                              <th
                                key={i}
                                className="text-left py-2 px-3 border-b border-slate-200 font-bold"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {slide.table.rows.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => (
                                <td
                                  key={ci}
                                  className={`py-2 px-3 ${
                                    ci === 0
                                      ? 'font-semibold text-slate-900'
                                      : 'text-slate-700'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE 4-STEP AGD SIMULATOR */}
        {activeTab === 'agd' && (
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {/* Official 5 Module Cases Presets */}
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Muat 5 Kasus Resmi Modul IKes Rajawali (Hal. 20–21)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {OFFICIAL_AGD_CASES.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setActivePresetId(preset.id);
                      setPH(preset.pH);
                      setPCO2(preset.pCO2);
                      setHco3(preset.hco3);
                      setPO2(preset.pO2);
                      setKPlus(preset.kPlus);
                    }}
                    className={`text-left p-3 rounded-xl border transition ${
                      activePresetId === preset.id
                        ? 'bg-[#0B2545] text-white border-[#0B2545]'
                        : 'bg-white border-slate-200 hover:border-teal-500 text-slate-800'
                    }`}
                  >
                    <div className="text-xs font-bold">{preset.label}</div>
                    <div
                      className={`text-[11px] font-mono-data mt-1 ${
                        activePresetId === preset.id
                          ? 'text-teal-300'
                          : 'text-slate-500'
                      }`}
                    >
                      pH {preset.pH} · PCO2 {preset.pCO2} · HCO3− {preset.hco3} ·
                      PO2 {preset.pO2}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Sliders Control */}
              <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-4">
                <h3 className="text-sm font-bold text-[#0B2545]">
                  Parameter Analisa Gas Darah & Kalium
                </h3>

                {[
                  {
                    label: 'pH Darah Arteri',
                    ref: 'Normal 7,35–7,45',
                    value: pH,
                    min: 6.95,
                    max: 7.7,
                    step: 0.005,
                    unit: '',
                    set: (v: number) => {
                      setActivePresetId('custom');
                      setPH(v);
                    },
                    display: pH.toFixed(3),
                  },
                  {
                    label: 'PCO2 (Komponen Respiratorik)',
                    ref: 'Normal 35–45 mmHg',
                    value: pCO2,
                    min: 15,
                    max: 100,
                    step: 0.5,
                    unit: 'mmHg',
                    set: (v: number) => {
                      setActivePresetId('custom');
                      setPCO2(v);
                    },
                    display: `${pCO2.toFixed(1)} mmHg`,
                  },
                  {
                    label: 'HCO3− (Komponen Metabolik)',
                    ref: 'Normal 22–26 mEq/L',
                    value: hco3,
                    min: 6,
                    max: 42,
                    step: 0.5,
                    unit: 'mEq/L',
                    set: (v: number) => {
                      setActivePresetId('custom');
                      setHco3(v);
                    },
                    display: `${hco3.toFixed(1)} mEq/L`,
                  },
                  {
                    label: 'PO2 (Status Oksigenasi)',
                    ref: 'Normal 80–100 mmHg',
                    value: pO2,
                    min: 25,
                    max: 120,
                    step: 1,
                    unit: 'mmHg',
                    set: (v: number) => {
                      setActivePresetId('custom');
                      setPO2(v);
                    },
                    display: `${pO2.toFixed(1)} mmHg`,
                  },
                  {
                    label: 'Kalium Serum (K+)',
                    ref: 'Normal 3,5–5,5 mmol/L',
                    value: kPlus,
                    min: 2.0,
                    max: 7.5,
                    step: 0.05,
                    unit: 'mmol/L',
                    set: (v: number) => {
                      setActivePresetId('custom');
                      setKPlus(v);
                    },
                    display: `${kPlus.toFixed(2)} mmol/L`,
                  },
                ].map((ctrl) => (
                  <div key={ctrl.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">
                        {ctrl.label}{' '}
                        <span className="text-slate-400 font-normal">
                          ({ctrl.ref})
                        </span>
                      </span>
                      <span className="font-mono-data font-bold text-[#0B2545]">
                        {ctrl.display}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={ctrl.min}
                      max={ctrl.max}
                      step={ctrl.step}
                      value={ctrl.value}
                      onChange={(e) => ctrl.set(parseFloat(e.target.value))}
                      className="w-full accent-teal-600 cursor-pointer"
                    />
                  </div>
                ))}
              </div>

              {/* 4-Step Live Interpretation Panel */}
              <div className="p-5 rounded-xl bg-white border border-slate-200 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div
                    className={`p-3.5 rounded-xl border ${
                      agdResult.severity === 'critical'
                        ? 'bg-red-50 border-red-300 text-red-950'
                        : agdResult.severity === 'warning'
                        ? 'bg-amber-50 border-amber-300 text-amber-950'
                        : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    }`}
                  >
                    <div className="text-[11px] uppercase font-bold tracking-wider opacity-80">
                      Kesimpulan Interpretasi AGD (Metode 4 Langkah)
                    </div>
                    <div className="text-base font-bold mt-0.5">
                      {agdResult.finalConclusion}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="text-[11px] font-bold text-teal-700 uppercase">
                        Langkah 1 · Evaluasi pH
                      </div>
                      <div className="text-slate-800">{agdResult.step1Ph}</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="text-[11px] font-bold text-teal-700 uppercase">
                        Langkah 2 · Gangguan Primer (ROME)
                      </div>
                      <div className="text-slate-800">
                        {agdResult.step2Primary}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="text-[11px] font-bold text-teal-700 uppercase">
                        Langkah 3 · Status Kompensasi
                      </div>
                      <div className="text-slate-800">
                        {agdResult.step3Compensation}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="text-[11px] font-bold text-teal-700 uppercase">
                        Langkah 4 · Status Oksigenasi (PO2)
                      </div>
                      <div className="text-slate-800">
                        {agdResult.step4Oxygenation}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="text-[11px] font-bold text-[#0B2545] uppercase">
                        Korelasi Elektrolit Kalium (K+)
                      </div>
                      <div className="text-slate-800">
                        {agdResult.kaliumNote}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => onOpenCase(24)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition"
                  >
                    Uji Kemampuan di Kasus #24 (AGD)
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: BANK SOAL RESMI 50 SOAL (A-E) */}
        {activeTab === 'banksoal' && currentBankQ && (
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {/* Filter & Progress */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {(['Semua', 'Teori', 'Kasus'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setBankFilter(cat);
                      setBankIndex(0);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      bankFilter === cat
                        ? 'bg-[#0B2545] text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {cat === 'Semua'
                      ? 'Semua (50)'
                      : cat === 'Teori'
                      ? 'Teori (1–25)'
                      : 'Kasus (26–50)'}
                  </button>
                ))}
              </div>
              <div className="text-xs font-semibold text-slate-600 font-mono-data">
                Terjawab Benar: {solvedCount}/50 · Soal #{currentBankQ.id} (
                {currentBankQ.category})
              </div>
            </div>

            {/* Question Card */}
            <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-teal-700">
                <span>
                  Bank Soal Resmi IKes Rajawali · Nomor {currentBankQ.id} ·{' '}
                  {currentBankQ.category}
                </span>
                {bankSoalSolved[currentBankQ.id] && (
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Sudah Dikuasai
                  </span>
                )}
              </div>

              <h3 className="text-base font-bold text-slate-900 leading-relaxed">
                {currentBankQ.id}. {currentBankQ.question}
              </h3>

              <div className="space-y-2">
                {currentBankQ.options.map((opt, idx) => {
                  const answered = currentPicked !== undefined;
                  const isPicked = currentPicked === idx;
                  const isRight = idx === currentBankQ.correctAnswer;

                  let cls =
                    'bg-slate-50 border-slate-200 hover:border-teal-500 text-slate-800';
                  if (answered) {
                    if (isRight) {
                      cls =
                        'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                    } else if (isPicked) {
                      cls = 'bg-red-50 border-red-500 text-red-950';
                    } else {
                      cls = 'bg-slate-50 border-slate-200 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setPickedAnswers((prev) => ({
                          ...prev,
                          [currentBankQ.id]: idx,
                        }));
                        onSolveBankSoal(
                          currentBankQ.id,
                          idx === currentBankQ.correctAnswer
                        );
                      }}
                      className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border-2 text-sm transition min-h-[48px] ${cls}`}
                    >
                      <span className="flex items-center justify-center h-6 w-6 rounded-md bg-[#0B2545] text-white text-xs font-bold shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {currentPicked !== undefined && (
                <div
                  className={`p-4 rounded-xl border text-sm space-y-2 ${
                    currentPicked === currentBankQ.correctAnswer
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-amber-50 border-amber-300 text-amber-950'
                  }`}
                >
                  <div className="font-bold">
                    {currentPicked === currentBankQ.correctAnswer
                      ? 'Benar! (+25 Poin Bank Soal)'
                      : `Belum Tepat · Kunci Resmi: ${String.fromCharCode(
                          65 + currentBankQ.correctAnswer
                        )}`}
                  </div>
                  <p className="leading-relaxed">{currentBankQ.explanation}</p>
                  {currentBankQ.relatedCaseIds &&
                    currentBankQ.relatedCaseIds.length > 0 && (
                      <div className="pt-1 flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold">
                          Terapkan di Simulasi Lab 3D:
                        </span>
                        {currentBankQ.relatedCaseIds.map((cid) => (
                          <button
                            key={cid}
                            type="button"
                            onClick={() => onOpenCase(cid)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#0B2545] underline hover:text-teal-700"
                          >
                            Kasus #{cid}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              )}

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <button
                  type="button"
                  disabled={bankIndex === 0}
                  onClick={() => setBankIndex((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-xs font-semibold text-slate-800"
                >
                  Sebelumnya
                </button>
                <span className="text-xs font-mono-data text-slate-500">
                  {bankIndex + 1} / {filteredBank.length}
                </span>
                <button
                  type="button"
                  disabled={bankIndex + 1 >= filteredBank.length}
                  onClick={() =>
                    setBankIndex((i) => Math.min(filteredBank.length - 1, i + 1))
                  }
                  className="px-4 py-2 rounded-lg bg-[#0B2545] hover:bg-slate-800 disabled:opacity-40 text-xs font-semibold text-white"
                >
                  Soal Berikutnya
                </button>
              </div>
            </div>

            {/* Compact Quick Number Navigator */}
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 mb-2.5">
                <GraduationCap className="w-4 h-4 text-teal-600" />
                Navigasi Cepat Nomor Soal
              </div>
              <div className="grid grid-cols-10 gap-1.5">
                {filteredBank.map((q, idx) => {
                  const isCurrent = idx === bankIndex;
                  const isSolved = bankSoalSolved[q.id];
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setBankIndex(idx)}
                      className={`h-8 rounded-md text-xs font-mono-data font-bold transition ${
                        isCurrent
                          ? 'bg-[#0B2545] text-white'
                          : isSolved
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {q.id}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
