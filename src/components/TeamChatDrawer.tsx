import React, { useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import { ChatMessage, ProfessionName } from '../types';

interface TeamChatDrawerProps {
  isOpen: boolean;
  messages: ChatMessage[];
  playerName: string;
  playerRole: ProfessionName;
  onClose: () => void;
  onSendMessage: (text: string) => void;
}

const SBAR_TEMPLATES = [
  'SBAR: Lapor nilai kritis K+ 6,8 mmol/L pada pasien gagal ginjal, sampel bebas hemolisis. Mohon konfirmasi read-back Dok.',
  'Koordinasi Flebotomi: Mohon konfirmasi dua identitas pasien & hentikan sementara jalur infus 2 menit sebelum pengambilan ulang.',
  'Info Mutu Lab: QC harian melanggar aturan Westgard 1-3s, seluruh rilis hasil pasien ditahan sementara hingga kalibrasi ulang selesai.',
  'Konsultasi Bank Darah: Uji silang serasi mayor inkompatibel (+2), kantong darah ditahan dan sedang disiapkan skrining antibodi.',
];

export const TeamChatDrawer: React.FC<TeamChatDrawerProps> = ({
  isOpen,
  messages,
  playerName,
  playerRole,
  onClose,
  onSendMessage,
}) => {
  const [draft, setDraft] = useState('');

  if (!isOpen) return null;

  const submit = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    onSendMessage(clean);
    setDraft('');
  };

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-full max-w-md bg-white border-l border-slate-200 shadow-2xl flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 bg-[#0B2545] text-white shrink-0">
        <div className="flex items-center gap-2.5">
          <MessageSquare className="w-5 h-5 text-teal-300" />
          <div>
            <h2 className="text-sm font-bold">
              Komunikasi Tim Interprofesional
            </h2>
            <div className="text-[11px] text-teal-200">
              {playerName} · {playerRole}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex items-center justify-center h-8 w-8 rounded-lg bg-white/10 hover:bg-red-600 text-white transition"
          aria-label="Tutup Chat Tim"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Quick SBAR Templates */}
      <div className="p-3 bg-slate-50 border-b border-slate-200 shrink-0">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          Template Cepat SBAR & Read-Back
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {SBAR_TEMPLATES.map((tpl, i) => (
            <button
              key={i}
              type="button"
              onClick={() => submit(tpl)}
              className="shrink-0 max-w-[230px] truncate px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-teal-500 text-xs text-slate-700 font-medium transition"
              title={tpl}
            >
              {tpl}
            </button>
          ))}
        </div>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8FAFC]">
        {messages.map((m) => {
          const isMe = m.sender === playerName;
          return (
            <div
              key={m.id}
              className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
            >
              <div className="text-[11px] text-slate-500 mb-0.5 px-1">
                <strong className="text-slate-700">{m.sender}</strong> ·{' '}
                {m.role} · <span className="font-mono-data">{m.timestamp}</span>
              </div>
              <div
                className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  isMe
                    ? 'bg-[#0B2545] text-white'
                    : 'bg-white border border-slate-200 text-slate-800'
                }`}
              >
                {m.text}
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(draft);
        }}
        className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Tulis pesan koordinasi ke dokter, perawat, atau rekan ATLM..."
          className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-teal-600 focus:outline-none"
        />
        <button
          type="submit"
          className="flex items-center justify-center h-10 w-10 rounded-lg bg-teal-600 hover:bg-teal-700 text-white transition shrink-0"
          aria-label="Kirim pesan"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
