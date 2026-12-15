export type DepartmentName =
  | 'Pra-Analitik'
  | 'Hematologi'
  | 'Kimia Klinik'
  | 'Urinalisis'
  | 'Cairan Tubuh'
  | 'Mikrobiologi'
  | 'Imunologi'
  | 'Bank Darah'
  | 'Molekuler'
  | 'Quality Control'
  | 'Keselamatan Pasien';

export type ProfessionName =
  | 'Mahasiswa ATLM'
  | 'Dokter'
  | 'Perawat'
  | 'Apoteker'
  | 'Radiografer'
  | 'Analis Mikrobiologi';

export type TeamId = 'hematologi' | 'kimia' | 'mikrobiologi' | 'bankdarah';

export interface CaseQuestion {
  question: string;
  options: string[];
  correctAnswer: number; // 0-based index in TS; converted to 1-based in Luau export
  explanation: string;
  safetyViolationIndex?: number; // Selecting this dangerous option incurs a safety penalty
  safetyWarning?: string;
}

export interface ClinicalCase {
  id: number;
  floor: 1 | 2 | 3 | 4 | 5;
  module: DepartmentName;
  title: string;
  patientInfo: string;
  doctorOrder: string;
  scenario: string;
  specimen: string;
  preAnalyticNote: string;
  objective: string;
  labResults: { parameter: string; value: string; note: string }[];
  tasks: string[];
  npcCollaboration: {
    speaker: ProfessionName;
    name: string;
    message: string;
    replyOption: string;
    replyFeedback: string;
  };
  requiresPhysicianEscalation?: boolean;
  relatedSlideRef?: string;
  questions: CaseQuestion[];
}

export interface BankSoalQuestion {
  id: number;
  category: 'Teori' | 'Kasus';
  question: string;
  options: [string, string, string, string, string];
  correctAnswer: number; // 0=A, 1=B, 2=C, 3=D, 4=E
  explanation: string;
  relatedCaseIds?: number[];
}

export interface LearningSlide {
  id: string;
  part: string;
  slideNumber: string;
  title: string;
  summary: string;
  bullets: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  relatedCaseIds: number[];
}

export interface FloorInfo {
  id: 1 | 2 | 3 | 4 | 5;
  name: string;
  subtitle: string;
  description: string;
  departments: DepartmentName[];
  accentColor: string;
}

export interface StationPrompt {
  id: string;
  type: 'department' | 'profession' | 'npc' | 'learning' | 'elevator' | 'roblox';
  title: string;
  subtitle: string;
  department?: DepartmentName;
  profession?: ProfessionName;
  npcId?: string;
  floor: 1 | 2 | 3 | 4 | 5;
  x: number;
  z: number;
}

export interface NpcProfile {
  id: string;
  name: string;
  role: ProfessionName;
  floor: 1 | 2 | 3 | 4 | 5;
  x: number;
  z: number;
  coatColor: string;
  accentColor: string;
  greeting: string;
  clinicalTip: string;
  scopeNote: string;
}

export interface CompletedCaseRecord {
  caseId: number;
  score: number;
  correctCount: number;
  totalQuestions: number;
  safetyViolations: number;
  elapsedSeconds: number;
  completedAt: string;
}

export interface PlayerProfile {
  name: string;
  nim: string;
  profession: ProfessionName;
  teamId: TeamId;
  totalPoints: number;
  totalCorrect: number;
  totalAnswered: number;
  totalTimeSeconds: number;
  completedCases: Record<number, CompletedCaseRecord>;
  bankSoalSolved: Record<number, boolean>;
  bankSoalPoints: number;
  badges: string[];
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  role: ProfessionName;
  teamId: TeamId;
  points: number;
  accuracy: number;
  casesCompleted: number;
  avgTimeSec: number;
  badge: string;
  isCurrentUser?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: string;
  role: ProfessionName;
  text: string;
  timestamp: string;
  isSystem?: boolean;
}
