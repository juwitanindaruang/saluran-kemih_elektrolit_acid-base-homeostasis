import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Building2,
  ChevronDown,
  ChevronUp,
  Code2,
  FlaskConical,
  MessageSquare,
  Stethoscope,
  Trophy,
  X,
} from 'lucide-react';
import { CaseSimulationModal } from './components/CaseSimulationModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { LearningCenterModal } from './components/LearningCenterModal';
import { MobileControls } from './components/MobileControls';
import { RobloxExportModal } from './components/RobloxExportModal';
import { TeamChatDrawer } from './components/TeamChatDrawer';
import { FLOORS, NPCS, PROFESSIONS } from './data/casesIndex';
import { HospitalScene3D, MobileInputState } from './scene/HospitalScene3D';
import {
  ChatMessage,
  CompletedCaseRecord,
  DepartmentName,
  NpcProfile,
  PlayerProfile,
  ProfessionName,
  StationPrompt,
  TeamId,
} from './types';

const STORAGE_KEY = 'atlm_rajawali_simulator_v1';

const DEFAULT_PROFILE: PlayerProfile = {
  name: 'Mahasiswa ATLM',
  nim: 'ATLM-2025',
  profession: 'Mahasiswa ATLM',
  teamId: 'kimia',
  totalPoints: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  totalTimeSeconds: 0,
  completedCases: {},
  bankSoalSolved: {},
  bankSoalPoints: 0,
  badges: ['Anggota Lab IKes Rajawali'],
};

const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'dr. Juwita Ninda S., M.Kes',
    role: 'Dokter',
    text: 'Selamat datang di Hospital Lab Simulator ATLM! Jelajahi Lantai 1–5, buka Ruang Belajar IKes Rajawali, dan latih 50 kasus klinis bersama tim.',
    timestamp: '08:00',
  },
  {
    id: 'msg-2',
    sender: 'Ns. Sinta Permata, S.Kep',
    role: 'Perawat',
    text: 'Pasien IGD baru saja diregistrasi. Rekan ATLM di Lantai 2 mohon cek permintaan flebotomi dan verifikasi dua identitas pasien.',
    timestamp: '08:02',
  },
];

function loadSavedProfile(): PlayerProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      completedCases: parsed.completedCases || {},
      bankSoalSolved: parsed.bankSoalSolved || {},
      badges: Array.isArray(parsed.badges)
        ? parsed.badges
        : DEFAULT_PROFILE.badges,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function computeBadges(p: PlayerProfile): string[] {
  const badges = new Set<string>(['Anggota Lab IKes Rajawali']);
  const caseCount = Object.keys(p.completedCases).length;
  const bankCount = Object.values(p.bankSoalSolved).filter(Boolean).length;
  const accuracy =
    p.totalAnswered > 0 ? (p.totalCorrect / p.totalAnswered) * 100 : 0;

  if (caseCount >= 1) badges.add('Praktikan ATLM Aktif');
  if (caseCount >= 5) badges.add('Analis Klinis Terampil');
  if (caseCount >= 15) badges.add('Master 5 Lantai Rumah Sakit');
  if (bankCount >= 10) badges.add('Penguasaan Bank Soal Rajawali');
  if (accuracy >= 90 && p.totalAnswered >= 6) badges.add('Akurasi Presisi ≥90%');
  if (p.completedCases[24] || p.completedCases[22]) {
    badges.add('Spesialis AGD & Elektrolit');
  }
  if (p.completedCases[50]) badges.add('Penjaga Keselamatan Pasien');
  return Array.from(badges);
}

export default function App() {
  const [profile, setProfile] = useState<PlayerProfile>(() => loadSavedProfile());
  const [activeFloor, setActiveFloor] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [nearestStation, setNearestStation] = useState<StationPrompt | null>(
    null
  );
  const [dockExpanded, setDockExpanded] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  // Modals & Drawers
  const [caseModalOpen, setCaseModalOpen] = useState(false);
  const [caseModalDept, setCaseModalDept] = useState<DepartmentName | 'Semua'>(
    'Semua'
  );
  const [caseModalId, setCaseModalId] = useState<number | null>(null);
  const [learningOpen, setLearningOpen] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [robloxOpen, setRobloxOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeNpc, setActiveNpc] = useState<NpcProfile | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT);

  const mobileInputRef = useRef<MobileInputState>({
    moveX: 0,
    moveY: 0,
    jumpRequested: false,
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  }, []);

  const isAnyOverlayOpen =
    caseModalOpen ||
    learningOpen ||
    leaderboardOpen ||
    robloxOpen ||
    chatOpen ||
    activeNpc !== null;

  const handleActivateStation = useCallback(
    (station: StationPrompt) => {
      if (station.type === 'department' && station.department) {
        setCaseModalDept(station.department);
        setCaseModalId(null);
        setCaseModalOpen(true);
      } else if (station.type === 'profession' && station.profession) {
        setProfile((prev) => ({
          ...prev,
          profession: station.profession!,
        }));
        showToast(`Peran karakter 3D diubah menjadi ${station.profession}`);
      } else if (station.type === 'learning') {
        setLearningOpen(true);
      } else if (station.type === 'roblox') {
        setRobloxOpen(true);
      } else if (station.type === 'elevator') {
        const nextFloor = ((activeFloor % 5) + 1) as 1 | 2 | 3 | 4 | 5;
        setActiveFloor(nextFloor);
        showToast(`Lift tiba di Lantai ${nextFloor}`);
      } else if (station.type === 'npc' && station.npcId) {
        const npc = NPCS.find((n) => n.id === station.npcId) || null;
        setActiveNpc(npc);
      }
    },
    [activeFloor, showToast]
  );

  const handleCompleteCase = useCallback(
    (record: CompletedCaseRecord) => {
      setProfile((prev) => {
        const existing = prev.completedCases[record.caseId];
        const updatedCases = {
          ...prev.completedCases,
          [record.caseId]:
            existing && existing.score > record.score ? existing : record,
        };
        const totalPoints = Object.values(updatedCases).reduce(
          (sum, r) => sum + r.score,
          0
        );
        const totalCorrect = Object.values(updatedCases).reduce(
          (sum, r) => sum + r.correctCount,
          0
        );
        const totalAnswered = Object.values(updatedCases).reduce(
          (sum, r) => sum + r.totalQuestions,
          0
        );
        const totalTimeSeconds = Object.values(updatedCases).reduce(
          (sum, r) => sum + r.elapsedSeconds,
          0
        );
        const next: PlayerProfile = {
          ...prev,
          completedCases: updatedCases,
          totalPoints,
          totalCorrect,
          totalAnswered,
          totalTimeSeconds,
        };
        next.badges = computeBadges(next);
        return next;
      });
    },
    []
  );

  const handleSolveBankSoal = useCallback(
    (questionId: number, isCorrect: boolean) => {
      if (!isCorrect) return;
      setProfile((prev) => {
        if (prev.bankSoalSolved[questionId]) return prev;
        const solved = { ...prev.bankSoalSolved, [questionId]: true };
        const bankSoalPoints =
          Object.values(solved).filter(Boolean).length * 25;
        const next: PlayerProfile = {
          ...prev,
          bankSoalSolved: solved,
          bankSoalPoints,
        };
        next.badges = computeBadges(next);
        return next;
      });
    },
    []
  );

  const handleUpdateProfile = useCallback(
    (patch: {
      name?: string;
      nim?: string;
      profession?: ProfessionName;
      teamId?: TeamId;
    }) => {
      setProfile((prev) => ({ ...prev, ...patch }));
    },
    []
  );

  const handleResetProgress = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    showToast('Progres simulasi telah direset ke awal.');
  }, [showToast]);

  const handleSendChat = useCallback(
    (text: string) => {
      const nowStr = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      });
      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        sender: profile.name,
        role: profile.profession,
        text,
        timestamp: nowStr,
      };
      setMessages((prev) => [...prev, userMsg]);

      // Contextual simulated interprofessional response
      const lower = text.toLowerCase();
      let replySender = 'dr. Juwita Ninda S., M.Kes';
      let replyRole: ProfessionName = 'Dokter';
      let replyText =
        'Terima kasih koordinasinya. Pastikan verifikasi identitas pasien, QC analitik, dan dokumentasi read-back sudah lengkap sesuai SOP.';

      if (lower.includes('kalium') || lower.includes('k+') || lower.includes('kritis')) {
        replyText =
          'Read-back diterima: nilai kritis kalium sudah saya catat. Terima kasih sudah menyingkirkan hemolisis sampel; tim klinis segera evaluasi EKG dan terapi stabilisasi membran jantung.';
      } else if (lower.includes('infus') || lower.includes('flebotomi')) {
        replySender = 'Ns. Sinta Permata, S.Kep';
        replyRole = 'Perawat';
        replyText =
          'Siap rekan ATLM! Gelang identitas pasien sudah dikonfirmasi ulang dan lengan kontralateral tanpa infus siap untuk flebotomi.';
      } else if (lower.includes('westgard') || lower.includes('qc')) {
        replySender = 'Hendra Wijaya, S.Tr.Kes';
        replyRole = 'Mahasiswa ATLM';
        replyText =
          'Langkah tepat! Tahan rilis hasil pasien saat pelanggaran 1-3s, lakukan pengecekan reagen/kalibrasi, dan jalankan kontrol ulang sebelum validasi.';
      } else if (lower.includes('darah') || lower.includes('crossmatch')) {
        replySender = 'Hendra Wijaya, S.Tr.Kes';
        replyRole = 'Mahasiswa ATLM';
        replyText =
          'Unit darah inkompatibel sudah dikarantina. Lanjutkan skrining antibodi dan siapkan kantong donor lain yang benar-benar kompatibel.';
      }

      window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `npc-${Date.now()}`,
            sender: replySender,
            role: replyRole,
            text: replyText,
            timestamp: new Date().toLocaleTimeString('id-ID', {
              hour: '2-digit',
              minute: '2-digit',
            }),
          },
        ]);
      }, 650);
    },
    [profile.name, profile.profession]
  );

  const currentFloorMeta =
    FLOORS.find((f) => f.id === activeFloor) || FLOORS[0];
  const totalScore = profile.totalPoints + profile.bankSoalPoints;
  const casesDoneCount = Object.keys(profile.completedCases).length;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#E6EEF5] text-slate-900">
      {/* FULL-VIEWPORT 3D HOSPITAL WORLD */}
      <HospitalScene3D
        activeFloor={activeFloor}
        profession={profile.profession}
        playerName={profile.name}
        isModalOpen={isAnyOverlayOpen}
        mobileInputRef={mobileInputRef}
        onNearestStationChange={setNearestStation}
        onActivateStation={handleActivateStation}
      />

      {/* TOP MINIMAL HEADER BAR (Solid dark navy, no backdrop-blur over WebGL) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 p-3 sm:p-4 flex items-start justify-between gap-3">
        <div className="pointer-events-auto flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#0B2545]/95 text-white shadow-lg border border-white/10 max-w-full sm:max-w-lg">
          <img
            src="/assets/aistudio/image_01bd58a6.png"
            alt="Logo Institut Kesehatan Rajawali"
            className="h-9 w-9 rounded-full bg-white p-0.5 object-contain shrink-0"
          />
          <div className="min-w-0">
            <h1 className="text-xs sm:text-sm font-bold tracking-tight truncate">
              Hospital Lab Simulator — ATLM Edition
            </h1>
            <div className="text-[11px] text-teal-300 truncate">
              {currentFloorMeta.name}
            </div>
          </div>
        </div>

        {/* Compact Score & Role Summary */}
        <div className="pointer-events-auto hidden md:flex items-center gap-4 px-4 py-2.5 rounded-xl bg-[#0B2545]/95 text-white shadow-lg border border-white/10 text-xs">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-300">
              Peran Aktif
            </div>
            <div className="font-bold text-teal-300">{profile.profession}</div>
          </div>
          <div className="h-6 w-px bg-white/15" />
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-300">
              Total Poin
            </div>
            <div className="font-mono-data font-bold text-white">
              {totalScore.toLocaleString('id-ID')}
            </div>
          </div>
          <div className="h-6 w-px bg-white/15" />
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-300">
              Kasus Selesai
            </div>
            <div className="font-mono-data font-bold text-white">
              {casesDoneCount}/50
            </div>
          </div>
        </div>
      </header>

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-xl bg-[#0B2545] text-white text-xs sm:text-sm font-semibold shadow-xl border border-teal-400/50">
          {toast}
        </div>
      )}

      {/* MOBILE VIRTUAL JOYSTICK + JUMP + PROXIMITY PROMPT BUTTON */}
      <MobileControls
        inputRef={mobileInputRef}
        nearestStation={nearestStation}
        onInteract={handleActivateStation}
        visible={!isAnyOverlayOpen}
      />

      {/* COLLAPSIBLE BOTTOM CONTROL DOCK */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex flex-col items-center px-3 pb-3">
        <div className="pointer-events-auto w-full max-w-4xl rounded-2xl bg-[#0B2545]/95 text-white shadow-2xl border border-white/15 overflow-hidden">
          <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10">
            <div className="flex items-center gap-1.5 overflow-x-auto">
              <Building2 className="w-4 h-4 text-teal-300 shrink-0 mr-1" />
              {FLOORS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setActiveFloor(f.id);
                    showToast(`Pindah ke ${f.name}`);
                  }}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition shrink-0 ${
                    activeFloor === f.id
                      ? 'bg-teal-500 text-slate-950'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  Lt.{f.id}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDockExpanded((v) => !v)}
              className="flex items-center gap-1 text-[11px] font-semibold text-teal-300 hover:text-white pl-2 shrink-0"
            >
              {dockExpanded ? 'Ringkas' : 'Menu'}
              {dockExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronUp className="w-4 h-4" />
              )}
            </button>
          </div>

          {dockExpanded && (
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 p-2">
              <button
                type="button"
                onClick={() => {
                  setCaseModalDept('Semua');
                  setCaseModalId(null);
                  setCaseModalOpen(true);
                }}
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition"
              >
                <FlaskConical className="w-4 h-4 shrink-0" />
                <span className="truncate">50 Kasus</span>
              </button>

              <button
                type="button"
                onClick={() => setLearningOpen(true)}
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition"
              >
                <BookOpen className="w-4 h-4 text-teal-300 shrink-0" />
                <span className="truncate">Ruang Belajar</span>
              </button>

              <button
                type="button"
                onClick={() => setLeaderboardOpen(true)}
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition"
              >
                <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="truncate">Leaderboard</span>
              </button>

              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition"
              >
                <MessageSquare className="w-4 h-4 text-sky-300 shrink-0" />
                <span className="truncate">Chat Tim</span>
              </button>

              <button
                type="button"
                onClick={() => setRobloxOpen(true)}
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition"
              >
                <Code2 className="w-4 h-4 text-indigo-300 shrink-0" />
                <span className="truncate">Ekspor Roblox</span>
              </button>

              <select
                value={profile.profession}
                onChange={(e) => {
                  const prof = e.target.value as ProfessionName;
                  handleUpdateProfile({ profession: prof });
                  showToast(`Peran aktif: ${prof}`);
                }}
                aria-label="Pilih Peran Profesi Kesehatan"
                className="py-2 px-2 rounded-lg bg-white/10 text-white text-xs font-semibold border border-white/15 focus:outline-none truncate"
              >
                {PROFESSIONS.map((p) => (
                  <option key={p.name} value={p.name} className="text-slate-900">
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* NPC INTERACTION DIALOGUE POPOVER */}
      {activeNpc && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-[#0B2545] text-white">
              <div className="flex items-center gap-2.5">
                <Stethoscope className="w-5 h-5 text-teal-300" />
                <div>
                  <div className="text-xs text-teal-300 font-medium">
                    {activeNpc.role} · Lantai {activeNpc.floor}
                  </div>
                  <h3 className="text-base font-bold">{activeNpc.name}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveNpc(null)}
                className="h-8 w-8 rounded-lg bg-white/10 hover:bg-red-600 flex items-center justify-center"
                aria-label="Tutup dialog NPC"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-sm">
              <p className="text-slate-800 leading-relaxed">
                "{activeNpc.greeting}"
              </p>
              <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-950 text-xs leading-relaxed">
                <strong>Tips Klinis-Laboratoris:</strong> {activeNpc.clinicalTip}
              </div>
              <div className="text-xs text-slate-500">
                <strong>Ruang Lingkup Profesi:</strong> {activeNpc.scopeNote}
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveNpc(null);
                    setChatOpen(true);
                  }}
                  className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800"
                >
                  Buka Chat Tim
                </button>
                <button
                  type="button"
                  onClick={() => setActiveNpc(null)}
                  className="px-4 py-2 rounded-lg bg-[#0B2545] hover:bg-slate-800 text-xs font-bold text-white"
                >
                  Mengerti, Lanjutkan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODALS & DRAWERS */}
      <CaseSimulationModal
        isOpen={caseModalOpen}
        initialDepartment={caseModalDept}
        initialCaseId={caseModalId}
        completedCases={profile.completedCases}
        onClose={() => setCaseModalOpen(false)}
        onCompleteCase={handleCompleteCase}
        onOpenLearning={() => {
          setCaseModalOpen(false);
          setLearningOpen(true);
        }}
        onJumpToFloor={(f) => setActiveFloor(f)}
      />

      <LearningCenterModal
        isOpen={learningOpen}
        bankSoalSolved={profile.bankSoalSolved}
        onClose={() => setLearningOpen(false)}
        onSolveBankSoal={handleSolveBankSoal}
        onOpenCase={(caseId) => {
          setLearningOpen(false);
          setCaseModalDept('Semua');
          setCaseModalId(caseId);
          setCaseModalOpen(true);
        }}
      />

      <LeaderboardModal
        isOpen={leaderboardOpen}
        profile={profile}
        onClose={() => setLeaderboardOpen(false)}
        onUpdateProfile={handleUpdateProfile}
        onResetProgress={handleResetProgress}
      />

      <TeamChatDrawer
        isOpen={chatOpen}
        messages={messages}
        playerName={profile.name}
        playerRole={profile.profession}
        onClose={() => setChatOpen(false)}
        onSendMessage={handleSendChat}
      />

      <RobloxExportModal
        isOpen={robloxOpen}
        onClose={() => setRobloxOpen(false)}
      />
    </div>
  );
}
