import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FlaskConical,
  MessageSquare,
  Search,
  ShieldAlert,
  Stethoscope,
  X,
} from 'lucide-react';
import { ALL_CASES, DEPARTMENT_META } from '../data/casesIndex';
import {
  ClinicalCase,
  CompletedCaseRecord,
  DepartmentName,
} from '../types';

interface CaseSimulationModalProps {
  isOpen: boolean;
  initialDepartment: DepartmentName | 'Semua';
  initialCaseId: number | null;
  completedCases: Record<number, CompletedCaseRecord>;
  onClose: () => void;
  onCompleteCase: (record: CompletedCaseRecord) => void;
  onOpenLearning: () => void;
  onJumpToFloor: (floor: 1 | 2 | 3 | 4 | 5) => void;
}

const ALL_DEPARTMENTS: (DepartmentName | 'Semua')[] = [
  'Semua',
  'Pra-Analitik',
  'Hematologi',
  'Kimia Klinik',
  'Urinalisis',
  'Cairan Tubuh',
  'Mikrobiologi',
  'Imunologi',
  'Bank Darah',
  'Molekuler',
  'Quality Control',
  'Keselamatan Pasien',
];

export const CaseSimulationModal: React.FC<CaseSimulationModalProps> = ({
  isOpen,
  initialDepartment,
  initialCaseId,
  completedCases,
  onClose,
  onCompleteCase,
  onOpenLearning,
  onJumpToFloor,
}) => {
  const [selectedDept, setSelectedDept] = useState<DepartmentName | 'Semua'>(
    initialDepartment
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCase, setActiveCase] = useState<ClinicalCase | null>(null);

  // Per-case simulation workflow state
  const [stage, setStage] = useState<'prep' | 'quiz' | 'summary'>('prep');
  const [checkedTasks, setCheckedTasks] = useState<Record<number, boolean>>({});
  const [npcReplied, setNpcReplied] = useState(false);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [questionTimer, setQuestionTimer] = useState(30);
  const [caseStartMs, setCaseStartMs] = useState<number>(Date.now());
  const [quizScore, setQuizScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [safetyViolations, setSafetyViolations] = useState(0);
  const [lastPointsDelta, setLastPointsDelta] = useState<number | null>(null);

  const startCase = (c: ClinicalCase) => {
    setActiveCase(c);
    setStage('prep');
    setCheckedTasks({});
    setNpcReplied(false);
    setQIndex(0);
    setSelectedOption(null);
    setQuestionTimer(30);
    setCaseStartMs(Date.now());
    setQuizScore(0);
    setCorrectCount(0);
    setSafetyViolations(0);
    setLastPointsDelta(null);
  };

  useEffect(() => {
    if (!isOpen) return;
    setSelectedDept(initialDepartment);
    if (initialCaseId !== null) {
      const found = ALL_CASES.find((c) => c.id === initialCaseId);
      if (found) {
        startCase(found);
        return;
      }
    }
    setActiveCase(null);
  }, [isOpen, initialDepartment, initialCaseId]);

  // Countdown timer for Quizizz-style speed bonus
  useEffect(() => {
    if (!isOpen || stage !== 'quiz' || selectedOption !== null) return;
    const id = window.setInterval(() => {
      setQuestionTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isOpen, stage, selectedOption, qIndex]);

  const filteredCases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_CASES.filter((c) => {
      const matchDept = selectedDept === 'Semua' || c.module === selectedDept;
      const matchSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.module.toLowerCase().includes(q) ||
        c.scenario.toLowerCase().includes(q) ||
        String(c.id) === q;
      return matchDept && matchSearch;
    });
  }, [selectedDept, searchQuery]);

  if (!isOpen) return null;

  const allTasksDone =
    activeCase !== null &&
    activeCase.tasks.every((_, idx) => Boolean(checkedTasks[idx]));

  const prepBonus = (allTasksDone ? 100 : 0) + (npcReplied ? 50 : 0);

  const handleAnswerOption = (optIdx: number) => {
    if (!activeCase || selectedOption !== null) return;
    const q = activeCase.questions[qIndex];
    setSelectedOption(optIdx);

    const isCorrect = optIdx === q.correctAnswer;
    const isSafety =
      typeof q.safetyViolationIndex === 'number' &&
      optIdx === q.safetyViolationIndex;

    let delta = 0;
    if (isCorrect) {
      const speedBonus = Math.min(50, Math.round(questionTimer * 1.65));
      delta = 100 + speedBonus;
      setCorrectCount((prev) => prev + 1);
    } else if (isSafety) {
      delta = -50;
      setSafetyViolations((prev) => prev + 1);
    }

    setLastPointsDelta(delta);
    setQuizScore((prev) => Math.max(0, prev + delta));
  };

  const handleNextQuestion = () => {
    if (!activeCase) return;
    if (qIndex + 1 < activeCase.questions.length) {
      setQIndex((prev) => prev + 1);
      setSelectedOption(null);
      setQuestionTimer(30);
      setLastPointsDelta(null);
    } else {
      const finalScore = Math.max(0, prepBonus + quizScore);
      const elapsedSeconds = Math.max(
        5,
        Math.round((Date.now() - caseStartMs) / 1000)
      );
      onCompleteCase({
        caseId: activeCase.id,
        score: finalScore,
        correctCount,
        totalQuestions: activeCase.questions.length,
        safetyViolations,
        elapsedSeconds,
        completedAt: new Date().toISOString(),
      });
      setStage('summary');
    }
  };

  const currentQuestion =
    activeCase && stage === 'quiz' ? activeCase.questions[qIndex] : null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 p-3 sm:p-5">
      <div className="relative flex flex-col w-full max-w-5xl max-h-[92vh] rounded-2xl bg-[#F8FAFC] text-slate-900 shadow-2xl border border-slate-200 overflow-hidden">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 bg-[#0B2545] text-white shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {activeCase && (
              <button
                type="button"
                onClick={() => setActiveCase(null)}
                className="flex items-center justify-center h-9 w-9 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
                aria-label="Kembali ke daftar kasus"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className="min-w-0">
              <div className="text-xs font-medium text-teal-300 tracking-wide">
                {activeCase
                  ? `Kasus #${activeCase.id} · ${activeCase.module} · Lantai ${activeCase.floor}`
                  : `Simulasi 50 Kasus Klinis ATLM · ${Object.keys(completedCases).length}/50 Selesai`}
              </div>
              <h2 className="text-base sm:text-lg font-bold truncate">
                {activeCase
                  ? activeCase.title
                  : selectedDept === 'Semua'
                  ? 'Semua Departemen Laboratorium Medik'
                  : `Laboratorium ${selectedDept}`}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center h-9 w-9 rounded-lg bg-white/10 hover:bg-red-600 text-white transition shrink-0"
            aria-label="Tutup jendela kasus"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BODY: CASE DIRECTORY */}
        {!activeCase ? (
          <div className="flex flex-col flex-1 overflow-hidden">
            {/* Search & Department Filter */}
            <div className="p-4 bg-white border-b border-slate-200 space-y-3 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nomor kasus (1–50), judul, atau parameter lab (mis. AGD, Kalium, Westgard, BTA)..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-teal-600"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ALL_DEPARTMENTS.map((dept) => {
                  const active = selectedDept === dept;
                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => setSelectedDept(dept)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        active
                          ? 'bg-[#0B2545] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {dept}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Case Cards Grid */}
            <div className="flex-1 overflow-y-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredCases.map((c) => {
                const done = completedCases[c.id];
                const meta = DEPARTMENT_META[c.module];
                return (
                  <div
                    key={c.id}
                    className="flex flex-col justify-between p-4 rounded-xl bg-white border border-slate-200 hover:border-teal-500 transition shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold mb-1.5">
                        <span style={{ color: meta.color }}>
                          Kasus #{c.id} · {c.module} · Lantai {c.floor}
                        </span>
                        {done && (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-mono-data">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {done.score} pts
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 mb-1">
                        {c.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                        {c.scenario}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
                      <span className="text-[11px] text-slate-500">
                        {c.questions.length} Soal Kasus · {c.tasks.length} Prosedur
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onJumpToFloor(c.floor);
                            onClose();
                          }}
                          className="text-xs font-semibold text-slate-600 hover:text-teal-700 px-2 py-1"
                        >
                          Ke Lantai {c.floor}
                        </button>
                        <button
                          type="button"
                          onClick={() => startCase(c)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition"
                        >
                          {done ? 'Ulangi Simulasi' : 'Mulai Kasus'}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : stage === 'prep' ? (
          /* STAGE 1: CASE SCENARIO, LAB DATA, NPC COLLABORATION & PROCEDURE CHECKLIST */
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {/* Patient & Order Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Identitas & Kondisi Pasien
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {activeCase.patientInfo}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Permintaan Dokter
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {activeCase.doctorOrder}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Spesimen & Pra-Analitik
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {activeCase.specimen}
                </div>
              </div>
            </div>

            {/* Scenario & Objective */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0B2545]">
                  <Stethoscope className="w-4 h-4 text-teal-600" />
                  Skenario Klinis & Catatan Pra-Analitik
                </div>
                {activeCase.relatedSlideRef && (
                  <button
                    type="button"
                    onClick={onOpenLearning}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:underline"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Rujukan: {activeCase.relatedSlideRef}
                  </button>
                )}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {activeCase.scenario}
              </p>
              <div className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                <span className="font-bold">Catatan Pra-Analitik:</span>{' '}
                {activeCase.preAnalyticNote}
              </div>
              <div className="text-xs text-slate-600">
                <span className="font-semibold text-slate-800">
                  Tujuan Pembelajaran:
                </span>{' '}
                {activeCase.objective}
              </div>
            </div>

            {/* Lab Results Table */}
            <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0B2545]">
                  <FlaskConical className="w-4 h-4 text-teal-600" />
                  Hasil Pemeriksaan Laboratorium
                </div>
                {activeCase.requiresPhysicianEscalation && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-red-700">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Perhatian: Potensi Eskalasi Nilai Kritis / Dokter
                  </span>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200">
                      <th className="py-2.5 px-4">Parameter</th>
                      <th className="py-2.5 px-4">Hasil</th>
                      <th className="py-2.5 px-4">Catatan / Interpretasi Awal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeCase.labResults.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 px-4 font-semibold text-slate-900">
                          {row.parameter}
                        </td>
                        <td className="py-2.5 px-4 font-mono-data font-bold text-[#0B2545]">
                          {row.value}
                        </td>
                        <td className="py-2.5 px-4 text-slate-600">
                          {row.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Two-Column: NPC Collaboration (+50) & Procedure Checklist (+100) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* NPC Collaboration */}
              <div className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0B2545]">
                      <MessageSquare className="w-4 h-4 text-teal-600" />
                      Kolaborasi Interprofesional
                    </div>
                    <span className="text-xs font-mono-data font-bold text-teal-700">
                      {npcReplied ? '+50 Poin Diterima' : '+50 Poin'}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-500 mb-1">
                    {activeCase.npcCollaboration.name} ·{' '}
                    {activeCase.npcCollaboration.speaker}
                  </div>
                  <p className="text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-3 italic">
                    "{activeCase.npcCollaboration.message}"
                  </p>
                </div>

                {!npcReplied ? (
                  <button
                    type="button"
                    onClick={() => setNpcReplied(true)}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg bg-[#0B2545] hover:bg-slate-800 text-white text-xs font-semibold transition"
                  >
                    Kirim Respons SBAR / Read-Back: "
                    {activeCase.npcCollaboration.replyOption}"
                  </button>
                ) : (
                  <div className="text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    <div className="font-bold mb-0.5">
                      Komunikasi Terdokumentasi (+50 Poin)
                    </div>
                    {activeCase.npcCollaboration.replyFeedback}
                  </div>
                )}
              </div>

              {/* Procedure Checklist */}
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0B2545]">
                    <ClipboardCheck className="w-4 h-4 text-teal-600" />
                    Checklist Prosedur Laboratorium
                  </div>
                  <span className="text-xs font-mono-data font-bold text-teal-700">
                    {allTasksDone ? '+100 Poin Siap' : '+100 Poin'}
                  </span>
                </div>
                <div className="space-y-2">
                  {activeCase.tasks.map((task, idx) => {
                    const checked = Boolean(checkedTasks[idx]);
                    return (
                      <label
                        key={idx}
                        className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition text-sm ${
                          checked
                            ? 'bg-teal-50/70 border-teal-400 text-slate-900'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setCheckedTasks((prev) => ({
                              ...prev,
                              [idx]: !prev[idx],
                            }))
                          }
                          className="mt-0.5 h-4 w-4 accent-teal-600 shrink-0"
                        />
                        <span>{task}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Proceed to Quiz CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-200">
              <div className="text-xs text-slate-600">
                Bonus tahap persiapan saat ini:{' '}
                <strong className="font-mono-data text-teal-700">
                  +{prepBonus} poin
                </strong>{' '}
                (Lengkapi checklist & kolaborasi NPC untuk skor maksimal).
              </div>
              <button
                type="button"
                onClick={() => {
                  setStage('quiz');
                  setQIndex(0);
                  setSelectedOption(null);
                  setQuestionTimer(30);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm transition shadow-sm"
              >
                Lanjut ke Kuis Keputusan Klinis (3 Soal)
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : stage === 'quiz' && currentQuestion ? (
          /* STAGE 2: QUIZIZZ-STYLE CASE REASONING QUIZ */
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {/* Quiz Top Telemetry Bar */}
            <div className="flex items-center justify-between flex-wrap gap-3 p-3.5 rounded-xl bg-white border border-slate-200">
              <div className="text-sm font-bold text-[#0B2545]">
                Pertanyaan {qIndex + 1} dari {activeCase.questions.length}
              </div>
              <div className="flex items-center gap-4 text-xs font-mono-data font-bold">
                <span className="inline-flex items-center gap-1.5 text-slate-700">
                  <Clock className="w-4 h-4 text-teal-600" />
                  Bonus Cepat: {questionTimer}d
                </span>
                <span className="text-teal-700">
                  Skor Sementara: {prepBonus + quizScore} pts
                </span>
              </div>
            </div>

            {/* Compact Lab Reference Reminder */}
            <div className="px-4 py-2.5 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-700 flex flex-wrap gap-x-4 gap-y-1">
              {activeCase.labResults.map((r, i) => (
                <span key={i}>
                  <strong className="text-slate-900">{r.parameter}:</strong>{' '}
                  <span className="font-mono-data">{r.value}</span>
                </span>
              ))}
            </div>

            {/* Question Prompt */}
            <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {currentQuestion.question}
              </h3>

              <div className="grid grid-cols-1 gap-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const answered = selectedOption !== null;
                  const isPicked = selectedOption === idx;
                  const isRight = idx === currentQuestion.correctAnswer;
                  const isDanger =
                    typeof currentQuestion.safetyViolationIndex === 'number' &&
                    idx === currentQuestion.safetyViolationIndex;

                  let styleClass =
                    'bg-slate-50 border-slate-200 hover:border-teal-500 hover:bg-teal-50/40 text-slate-800';
                  if (answered) {
                    if (isRight) {
                      styleClass =
                        'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                    } else if (isPicked && isDanger) {
                      styleClass =
                        'bg-red-50 border-red-600 text-red-950 font-semibold';
                    } else if (isPicked) {
                      styleClass =
                        'bg-amber-50 border-amber-500 text-amber-950';
                    } else {
                      styleClass = 'bg-slate-50 border-slate-200 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleAnswerOption(idx)}
                      className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border-2 text-sm transition min-h-[52px] ${styleClass}`}
                    >
                      <span className="flex items-center justify-center h-6 w-6 rounded-md bg-[#0B2545] text-white text-xs font-bold shrink-0 mt-0.5">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="leading-snug">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Immediate Feedback Banner */}
              {selectedOption !== null && (
                <div className="space-y-3 pt-2">
                  {typeof currentQuestion.safetyViolationIndex === 'number' &&
                    selectedOption === currentQuestion.safetyViolationIndex && (
                      <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-300 text-red-900">
                        <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <div className="font-bold">
                            PELANGGARAN KESELAMATAN PASIEN (-50 Poin)
                          </div>
                          <p className="mt-0.5">
                            {currentQuestion.safetyWarning ||
                              'Tindakan ini berisiko membahayakan keselamatan pasien dan melanggar standar mutu ATLM.'}
                          </p>
                        </div>
                      </div>
                    )}

                  <div
                    className={`p-4 rounded-xl border text-sm ${
                      selectedOption === currentQuestion.correctAnswer
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-amber-50 border-amber-300 text-amber-950'
                    }`}
                  >
                    <div className="font-bold mb-1">
                      {selectedOption === currentQuestion.correctAnswer
                        ? `Tepat! (+${lastPointsDelta ?? 100} poin termasuk bonus kecepatan)`
                        : `Belum Tepat · Kunci Jawaban: ${String.fromCharCode(
                            65 + currentQuestion.correctAnswer
                          )}`}
                    </div>
                    <p className="leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2545] hover:bg-slate-800 text-white text-sm font-bold transition"
                    >
                      {qIndex + 1 < activeCase.questions.length
                        ? 'Soal Berikutnya'
                        : 'Lihat Evaluasi Kasus'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* STAGE 3: CASE EVALUATION SUMMARY */
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-teal-600 mx-auto" />
              <h3 className="text-xl font-bold text-[#0B2545]">
                Simulasi Kasus #{activeCase.id} Selesai
              </h3>
              <p className="text-sm text-slate-600 max-w-xl mx-auto">
                {activeCase.title} — seluruh hasil dan penilaian kompetensi Anda
                telah dicatat pada profil & leaderboard.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 max-w-2xl mx-auto">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Total Skor</div>
                  <div className="text-xl font-bold font-mono-data text-teal-700">
                    {Math.max(0, prepBonus + quizScore)}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Akurasi Kuis</div>
                  <div className="text-xl font-bold font-mono-data text-[#0B2545]">
                    {Math.round(
                      (correctCount / activeCase.questions.length) * 100
                    )}
                    %
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Jawaban Benar</div>
                  <div className="text-xl font-bold font-mono-data text-slate-900">
                    {correctCount}/{activeCase.questions.length}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Pelanggaran Safety</div>
                  <div
                    className={`text-xl font-bold font-mono-data ${
                      safetyViolations > 0 ? 'text-red-600' : 'text-emerald-700'
                    }`}
                  >
                    {safetyViolations}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600 leading-relaxed">
              <strong>Disclaimer Edukasi:</strong> Simulator ini dirancang khusus
              untuk pendidikan mahasiswa Teknologi Laboratorium Medis (ATLM) dan
              tidak digunakan untuk diagnosis atau terapi pasien nyata. Rentang
              rujukan, nilai kritis, breakpoint AST, dan cutoff PCR dapat
              bervariasi sesuai metode alat dan SOP rumah sakit setempat.
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveCase(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-900 text-sm font-semibold transition"
              >
                Pilih Kasus Lain
              </button>
              <button
                type="button"
                onClick={onOpenLearning}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-teal-600 text-slate-800 text-sm font-semibold transition"
              >
                <BookOpen className="w-4 h-4 text-teal-600" />
                Review Materi IKes Rajawali
              </button>
              {activeCase.id < 50 && (
                <button
                  type="button"
                  onClick={() => {
                    const next = ALL_CASES.find((c) => c.id === activeCase.id + 1);
                    if (next) startCase(next);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold transition"
                >
                  Lanjut ke Kasus #{activeCase.id + 1}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
