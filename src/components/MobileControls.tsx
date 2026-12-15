import React, { useRef, useState } from 'react';
import { ArrowUp, Hand } from 'lucide-react';
import { MobileInputState } from '../scene/HospitalScene3D';
import { StationPrompt } from '../types';

interface MobileControlsProps {
  inputRef: React.MutableRefObject<MobileInputState>;
  nearestStation: StationPrompt | null;
  onInteract: (station: StationPrompt) => void;
  visible: boolean;
}

export const MobileControls: React.FC<MobileControlsProps> = ({
  inputRef,
  nearestStation,
  onInteract,
  visible,
}) => {
  const baseRef = useRef<HTMLDivElement | null>(null);
  const [knobOffset, setKnobOffset] = useState({ x: 0, y: 0 });
  const activePointerId = useRef<number | null>(null);
  const maxRadius = 38;

  if (!visible) return null;

  const updateStick = (clientX: number, clientY: number) => {
    const el = baseRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxRadius) {
      dx = (dx / dist) * maxRadius;
      dy = (dy / dist) * maxRadius;
    }
    setKnobOffset({ x: dx, y: dy });
    inputRef.current.moveX = dx / maxRadius;
    inputRef.current.moveY = dy / maxRadius;
  };

  const resetStick = () => {
    activePointerId.current = null;
    setKnobOffset({ x: 0, y: 0 });
    inputRef.current.moveX = 0;
    inputRef.current.moveY = 0;
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-20 flex items-end justify-between px-4 sm:px-6">
      {/* Bottom-left Virtual Joystick (Android & Touch friendly) */}
      <div className="pointer-events-auto flex flex-col items-center gap-1.5">
        <div
          ref={baseRef}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            activePointerId.current = e.pointerId;
            updateStick(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (activePointerId.current === e.pointerId) {
              updateStick(e.clientX, e.clientY);
            }
          }}
          onPointerUp={(e) => {
            if (activePointerId.current === e.pointerId) resetStick();
          }}
          onPointerCancel={resetStick}
          className="relative h-28 w-28 rounded-full border-2 border-slate-300/80 bg-[#0B2545]/75 touch-none flex items-center justify-center shadow-lg"
          aria-label="Joystick gerak karakter 3D"
        >
          <div className="h-10 w-10 rounded-full border border-white/20" />
          <div
            style={{
              transform: `translate(${knobOffset.x}px, ${knobOffset.y}px)`,
            }}
            className="absolute h-12 w-12 rounded-full bg-teal-500 border-2 border-white shadow-md transition-transform duration-75"
          />
        </div>
        <span className="text-[11px] font-semibold tracking-wide text-slate-800 bg-white/85 px-2 py-0.5 rounded">
          Gerak (WASD / Sentuh)
        </span>
      </div>

      {/* Bottom-right Jump & ProximityPrompt Interact Buttons */}
      <div className="pointer-events-auto flex items-end gap-3">
        {nearestStation && (
          <button
            type="button"
            onClick={() => onInteract(nearestStation)}
            className="flex items-center gap-2 min-h-[54px] px-4 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 active:scale-95 text-white font-semibold text-sm shadow-xl border border-teal-400/60 transition"
          >
            <Hand className="w-5 h-5 shrink-0" />
            <div className="text-left leading-tight">
              <div className="text-[11px] uppercase tracking-wider text-teal-100">
                Interaksi [E]
              </div>
              <div className="max-w-[170px] truncate">{nearestStation.title}</div>
            </div>
          </button>
        )}

        <button
          type="button"
          onPointerDown={() => {
            inputRef.current.jumpRequested = true;
          }}
          className="flex flex-col items-center justify-center h-16 w-16 rounded-full bg-[#0B2545]/85 hover:bg-[#0B2545] active:scale-95 text-white border-2 border-slate-300/70 shadow-lg transition"
          aria-label="Lompat"
        >
          <ArrowUp className="w-5 h-5" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">
            Lompat
          </span>
        </button>
      </div>
    </div>
  );
};
