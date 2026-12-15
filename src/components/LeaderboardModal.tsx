import React, { useMemo, useState } from 'react';
import { Award, Medal, RotateCcw, Trophy, User, Users, X } from 'lucide-react';
import { PROFESSIONS, SEED_LEADERBOARD, TEAMS } from '../data/casesIndex';
import {
  LeaderboardEntry,
  PlayerProfile,
  ProfessionName,
  TeamId,
} from '../types';

interface LeaderboardModalProps {
  isOpen: boolean;
  profile: PlayerProfile;
  onClose: () => void;
  onUpdateProfile: (patch: {
    name?: string;
    nim?: string;
    profession?: ProfessionName;
    teamId?: TeamId;
  }) => void;
  onResetProgress: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  isOpen,
  profile,
  onClose,
  onUpdateProfile,
  onResetProgress,
}) => {
  const [tab, setTab] = useState<'individual' | 'teams' | 'profile'>(
    'individual'
  );
  const [nameInput, setNameInput] = useState(profile.name);
  const [nimInput, setNimInput] = useState(profile.nim);
  const [confirmReset, setConfirmReset] = useState(false);

  const userCasesCompleted = Object.keys(profile.completedCases).length;
  const userAccuracy =
    profile.totalAnswered > 0
      ? Math.round((profile.totalCorrect / profile.totalAnswered) * 100)
      : 0;
  const userAvgTime =
    userCasesCompleted > 0
      ? Math.round(profile.totalTimeSeconds / userCasesCompleted)
      : 0;
  const userTotalPoints = profile.totalPoints + profile.bankSoalPoints;

  const leaderboardRows = useMemo<LeaderboardEntry[]>(() => {
    const userEntry: LeaderboardEntry = {
      id: 'current-user',
      name: profile.name || 'Mahasiswa ATLM',
      role: profile.profession,
      teamId: profile.teamId,
      points: userTotalPoints,
      accuracy: userAccuracy,
      casesCompleted: userCasesCompleted,
      avgTimeSec: userAvgTime,
      badge: profile.badges[0] || 'Calon Analis Kompeten',
      isCurrentUser: true,
    };

    return [...SEED_LEADERBOARD, userEntry].sort((a, b) => b.points - a.points);
  }, [
    profile.name,
    profile.profession,
    profile.teamId,
    profile.badges,
    userTotalPoints,
    userAccuracy,
    userCasesCompleted,
    userAvgTime,
  ]);

  const teamStandings = useMemo(() => {
    return TEAMS.map((t) => {
      const bonus = t.id === profile.teamId ? userTotalPoints : 0;
      return {
        ...t,
        totalPoints: t.basePoints + bonus,
        isUserTeam: t.id === profile.teamId,
      };
    }).sort((a, b) => b.totalPoints - a.totalPoints);
  }, [profile.teamId, userTotalPoints]);

  if (!isOpen) return null;

  const maxTeamPts = Math.max(1, teamStandings[0]?.totalPoints || 1);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 p-3 sm:p-5">
      <div className="relative flex flex-col w-full max-w-4xl max-h-[90vh] rounded-2xl bg-[#F8FAFC] text-slate-900 shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#0B2545] text-white shrink-0">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-amber-400" />
            <div>
              <div className="text-xs text-teal-300 font-medium">
                Papan Peringkat & Kompetisi Antarkelompok ATLM
              </div>
              <h2 className="text-base sm:text-lg font-bold">
                Leaderboard & Profil Mahasiswa IKes Rajawali
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center h-9 w-9 rounded-lg bg-white/10 hover:bg-red-600 text-white transition"
            aria-label="Tutup Leaderboard"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 px-5 py-3 bg-white border-b border-slate-200 shrink-0">
          <button
            type="button"
            onClick={() => setTab('individual')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              tab === 'individual'
                ? 'bg-[#0B2545] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Medal className="w-4 h-4" />
            Peringkat Individu
          </button>
          <button
            type="button"
            onClick={() => setTab('teams')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              tab === 'teams'
                ? 'bg-[#0B2545] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            Kompetisi Antarkelompok
          </button>
          <button
            type="button"
            onClick={() => setTab('profile')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              tab === 'profile'
                ? 'bg-[#0B2545] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <User className="w-4 h-4" />
            Profil & Lencana Saya
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {tab === 'individual' && (
            <div className="space-y-4">
              <div className="overflow-x-auto rounded-xl bg-white border border-slate-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs uppercase tracking-wider text-slate-500 bg-slate-50 border-b border-slate-200">
                      <th className="py-3 px-4">#</th>
                      <th className="py-3 px-4">Mahasiswa & Profesi</th>
                      <th className="py-3 px-4">Poin</th>
                      <th className="py-3 px-4">Akurasi</th>
                      <th className="py-3 px-4">Kasus</th>
                      <th className="py-3 px-4">Rata Waktu</th>
                      <th className="py-3 px-4">Predikat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {leaderboardRows.map((row, index) => (
                      <tr
                        key={row.id}
                        className={
                          row.isCurrentUser ? 'bg-teal-50/70 font-semibold' : ''
                        }
                      >
                        <td className="py-3 px-4 font-mono-data font-bold text-[#0B2545]">
                          {index + 1}
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900">
                            {row.name} {row.isCurrentUser ? '(Anda)' : ''}
                          </div>
                          <div className="text-xs text-slate-500">
                            {row.role} ·{' '}
                            {TEAMS.find((t) => t.id === row.teamId)?.name}
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono-data font-bold text-teal-700">
                          {row.points.toLocaleString('id-ID')}
                        </td>
                        <td className="py-3 px-4 font-mono-data">
                          {row.accuracy}%
                        </td>
                        <td className="py-3 px-4 font-mono-data">
                          {row.casesCompleted}/50
                        </td>
                        <td className="py-3 px-4 font-mono-data text-slate-600">
                          {row.avgTimeSec > 0 ? `${row.avgTimeSec}d` : '—'}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-700">
                          {row.badge}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-500">
                Catatan: Skor Anda tersimpan otomatis di perangkat ini
                (localStorage). Untuk leaderboard lintas perangkat di kelas
                Roblox, gunakan skrip `HospitalGame.server.lua` dengan
                DataStore aktif di tab Ekspor Roblox.
              </p>
            </div>
          )}

          {tab === 'teams' && (
            <div className="space-y-3">
              {teamStandings.map((t, idx) => {
                const pct = Math.round((t.totalPoints / maxTeamPts) * 100);
                return (
                  <div
                    key={t.id}
                    className={`p-4 rounded-xl bg-white border ${
                      t.isUserTeam
                        ? 'border-teal-500 ring-1 ring-teal-500'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          #{idx + 1} · {t.name}{' '}
                          {t.isUserTeam ? '· Kelompok Anda' : ''}
                        </div>
                        <div className="text-xs text-slate-500">
                          {t.tagline} · {t.memberCount} Anggota Aktif
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold font-mono-data text-[#0B2545]">
                          {t.totalPoints.toLocaleString('id-ID')} pts
                        </div>
                      </div>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: t.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'profile' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-white border border-slate-200">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600">
                    Nama Lengkap Mahasiswa
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    onBlur={() =>
                      onUpdateProfile({
                        name: nameInput.trim() || 'Mahasiswa ATLM',
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-teal-600 focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600">
                    NIM / Kelas D3–D4 ATLM
                  </label>
                  <input
                    type="text"
                    value={nimInput}
                    onChange={(e) => setNimInput(e.target.value)}
                    onBlur={() =>
                      onUpdateProfile({ nim: nimInput.trim() || 'ATLM-2025' })
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-teal-600 focus:outline-none font-mono-data"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600">
                    Peran Karakter 3D Aktif
                  </label>
                  <select
                    value={profile.profession}
                    onChange={(e) =>
                      onUpdateProfile({
                        profession: e.target.value as ProfessionName,
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:border-teal-600 focus:outline-none"
                  >
                    {PROFESSIONS.map((p) => (
                      <option key={p.name} value={p.name}>
                        {p.name} — {p.roleTitle}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600">
                    Kelompok Kompetisi
                  </label>
                  <select
                    value={profile.teamId}
                    onChange={(e) =>
                      onUpdateProfile({ teamId: e.target.value as TeamId })
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:border-teal-600 focus:outline-none"
                  >
                    {TEAMS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Badges Earned */}
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0B2545]">
                  <Award className="w-4 h-4 text-teal-600" />
                  Lencana Kompetensi Diperoleh
                </div>
                {profile.badges.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    Selesaikan kasus klinis dan Bank Soal Resmi untuk membuka
                    lencana kompetensi ATLM Anda.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {profile.badges.map((b) => (
                      <div
                        key={b}
                        className="px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-xs font-semibold text-teal-900"
                      >
                        {b}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Safe Reset */}
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-100 border border-slate-200">
                <div className="text-xs text-slate-600">
                  Ingin mengulang simulasi dari awal untuk sesi praktikum baru?
                </div>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-red-500 text-xs font-semibold text-slate-700 hover:text-red-700"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Progres
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-1.5 rounded-lg bg-slate-200 text-xs font-semibold text-slate-800"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onResetProgress();
                        setConfirmReset(false);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-red-600 text-xs font-semibold text-white"
                    >
                      Konfirmasi Reset
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
