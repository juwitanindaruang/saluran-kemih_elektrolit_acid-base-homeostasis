import React, { useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import {
  getRobloxScripts,
  LUA_AUDIT_FINDINGS,
  ROBLOX_SETUP_STEPS,
} from '../data/robloxLuauExport';

interface RobloxExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RobloxExportModal: React.FC<RobloxExportModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [tab, setTab] = useState<'scripts' | 'audit' | 'guide'>('scripts');
  const scripts = useMemo(() => getRobloxScripts(), []);
  const [selectedId, setSelectedId] = useState(scripts[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const activeScript =
    scripts.find((s) => s.id === selectedId) || scripts[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeScript.content);
      setCopiedId(activeScript.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const handleDownload = () => {
    const blob = new Blob([activeScript.content], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeScript.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 p-3 sm:p-5">
      <div className="relative flex flex-col w-full max-w-5xl max-h-[92vh] rounded-2xl bg-[#F8FAFC] text-slate-900 shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#0B2545] text-white shrink-0">
          <div className="flex items-center gap-3">
            <Code2 className="w-6 h-6 text-teal-300" />
            <div>
              <div className="text-xs text-teal-300 font-medium">
                Roblox Studio Luau Audit & Export Center · Siap Android &
                Multiplayer
              </div>
              <h2 className="text-base sm:text-lg font-bold">
                5 Skrip Luau Valid (1-Indexed) — Hospital Lab Simulator ATLM
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center h-9 w-9 rounded-lg bg-white/10 hover:bg-red-600 text-white transition"
            aria-label="Tutup Ekspor Roblox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 px-5 py-3 bg-white border-b border-slate-200 shrink-0">
          <button
            type="button"
            onClick={() => setTab('scripts')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              tab === 'scripts'
                ? 'bg-[#0B2545] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Code2 className="w-4 h-4" />
            Ekspor 5 Skrip Luau
          </button>
          <button
            type="button"
            onClick={() => setTab('audit')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              tab === 'audit'
                ? 'bg-[#0B2545] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Hasil Audit & Perbaikan Bug ({LUA_AUDIT_FINDINGS.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('guide')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              tab === 'guide'
                ? 'bg-[#0B2545] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            Panduan Roblox Studio & Android
          </button>
        </div>

        {/* TAB 1: SCRIPTS VIEWER & DOWNLOADER */}
        {tab === 'scripts' && (
          <div className="flex-1 overflow-hidden flex flex-col lg:flex-row">
            {/* Sidebar list */}
            <div className="lg:w-72 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 p-3 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto shrink-0">
              {scripts.map((s) => {
                const active = s.id === activeScript.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedId(s.id)}
                    className={`text-left p-3 rounded-xl border transition shrink-0 lg:shrink ${
                      active
                        ? 'bg-[#0B2545] text-white border-[#0B2545]'
                        : 'bg-slate-50 border-slate-200 hover:border-teal-500 text-slate-800'
                    }`}
                  >
                    <div className="text-xs font-bold font-mono-data">
                      {s.filename}
                    </div>
                    <div
                      className={`text-[11px] mt-0.5 ${
                        active ? 'text-teal-300' : 'text-slate-500'
                      }`}
                    >
                      {s.scriptType}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Code panel */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-100 border-b border-slate-200 shrink-0">
                <div className="min-w-0">
                  <div className="text-xs font-mono-data font-bold text-[#0B2545] truncate">
                    Target Explorer: {activeScript.targetPath}
                  </div>
                  <div className="text-xs text-slate-600">
                    {activeScript.description}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-teal-600 text-xs font-semibold text-slate-800 transition"
                  >
                    {copiedId === activeScript.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Salin Luau
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Unduh .lua
                  </button>
                </div>
              </div>

              <pre className="flex-1 overflow-auto p-4 bg-[#0F172A] text-slate-100 text-xs font-mono-data leading-relaxed">
                <code>{activeScript.content}</code>
              </pre>
            </div>
          </div>
        )}

        {/* TAB 2: AUDIT FINDINGS */}
        {tab === 'audit' && (
          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            <p className="text-sm text-slate-600">
              Audit teknis terhadap 5 berkas starter Luau yang diunggah menemukan{' '}
              <strong>6 masalah utama</strong> (termasuk kesalahan sintaks JSON
              dan pergeseran indeks kunci jawaban 0-based vs 1-based) yang
              seluruhnya telah diperbaiki pada paket ekspor di atas:
            </p>
            {LUA_AUDIT_FINDINGS.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-white border border-slate-200 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span className="font-mono-data text-[#0B2545]">
                    {item.file}
                  </span>
                  <span
                    className={
                      item.severity === 'Kritis'
                        ? 'text-red-700'
                        : item.severity === 'Tinggi'
                        ? 'text-amber-700'
                        : 'text-teal-700'
                    }
                  >
                    Prioritas {item.severity}
                  </span>
                </div>
                <div className="text-sm text-slate-700">
                  <strong className="text-red-800">Temuan:</strong>{' '}
                  {item.bugFound}
                </div>
                <div className="text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5">
                  <strong>Perbaikan Diterapkan:</strong> {item.fixApplied}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: SETUP GUIDE */}
        {tab === 'guide' && (
          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {ROBLOX_SETUP_STEPS.map((s) => (
              <div
                key={s.step}
                className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200"
              >
                <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-[#0B2545] text-white font-mono-data font-bold text-sm shrink-0">
                  {s.step}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {s.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
