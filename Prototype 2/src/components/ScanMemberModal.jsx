import React from 'react'
import { X, Sparkles, Award } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function ScanMemberModal() {
  const { scanModalOpen, setScanModalOpen, points, setPoints, showToast } = useApp()

  if (!scanModalOpen) return null

  return (
    // B-6: Full-screen high-contrast QR Member screen for effortless scanning at cashier
    <div className="absolute inset-0 z-50 bg-white flex flex-col animate-slide-up">
      <div className="shrink-0 px-5 py-4 bg-[#3B2314] text-[#FDF9F5] flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#E5C9A8]">Kenangan VIP QR</p>
          <h2 className="text-base font-extrabold">Scan Member di Kasir</h2>
        </div>
        <button
          onClick={() => setScanModalOpen(false)}
          aria-label="Tutup QR"
          className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-6 text-center bg-white">
        <p className="text-xs text-[#7A6355] mb-5 max-w-[260px] leading-relaxed">
          Poin langsung tercatat otomatis tanpa perlu menyebutkan nomor telepon.
        </p>

        {/* Full-width Crisp QR Container (288x288px) */}
        <div className="p-4 bg-white border-[3px] border-[#3B2314] rounded-3xl shadow-sm">
          <svg viewBox="0 0 120 120" className="w-72 h-72 max-w-[272px] max-h-[272px]" aria-label="QR Member Layar Penuh">
            <rect width="120" height="120" fill="#FFFFFF" />
            <rect x="8" y="8" width="28" height="28" fill="#1F120A" rx="3" />
            <rect x="13" y="13" width="18" height="18" fill="#FFFFFF" rx="1" />
            <rect x="17" y="17" width="10" height="10" fill="#1F120A" />
            <rect x="84" y="8" width="28" height="28" fill="#1F120A" rx="3" />
            <rect x="89" y="13" width="18" height="18" fill="#FFFFFF" rx="1" />
            <rect x="93" y="17" width="10" height="10" fill="#1F120A" />
            <rect x="8" y="84" width="28" height="28" fill="#1F120A" rx="3" />
            <rect x="13" y="89" width="18" height="18" fill="#FFFFFF" rx="1" />
            <rect x="17" y="93" width="10" height="10" fill="#1F120A" />
            <g fill="#1F120A">
              <rect x="44" y="10" width="6" height="6" />
              <rect x="56" y="10" width="12" height="6" />
              <rect x="44" y="22" width="12" height="6" />
              <rect x="64" y="22" width="10" height="6" />
              <rect x="10" y="44" width="12" height="6" />
              <rect x="28" y="44" width="8" height="6" />
              <rect x="44" y="44" width="18" height="6" />
              <rect x="68" y="44" width="12" height="6" />
              <rect x="90" y="44" width="16" height="6" />
              <rect x="16" y="56" width="16" height="6" />
              <rect x="40" y="56" width="10" height="10" />
              <rect x="56" y="56" width="12" height="6" />
              <rect x="76" y="56" width="10" height="10" />
              <rect x="96" y="56" width="14" height="6" />
              <rect x="10" y="70" width="18" height="6" />
              <rect x="34" y="70" width="12" height="6" />
              <rect x="54" y="70" width="18" height="6" />
              <rect x="84" y="70" width="22" height="6" />
              <rect x="44" y="84" width="8" height="14" />
              <rect x="58" y="84" width="14" height="6" />
              <rect x="80" y="84" width="10" height="10" />
              <rect x="98" y="84" width="12" height="12" />
              <rect x="58" y="98" width="18" height="12" />
              <rect x="84" y="102" width="24" height="8" />
            </g>
          </svg>
        </div>

        <p className="mt-5 font-mono text-lg font-extrabold tracking-widest text-[#3B2314]">
          KK-MBR-9024-881
        </p>

        <div className="mt-4 w-full p-3.5 rounded-2xl bg-[#FDF9F5] border border-[#EAE0D5] flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 font-semibold text-[#3B2314]">
            <Award className="w-4 h-4 text-[#C83228]" /> Poin Aktif
          </span>
          <span className="font-extrabold text-[#3B2314] tabular-nums">{points} Poin</span>
        </div>
      </div>

      <div className="shrink-0 p-5 bg-[#FDF9F5] border-t border-[#EAE0D5]">
        <button
          onClick={() => {
            setPoints((p) => p + 15)
            showToast('Scan kasir sukses! +15 Poin ditambahkan', 'success')
            setScanModalOpen(false)
          }}
          className="w-full min-h-[50px] rounded-2xl bg-[#3B2314] text-[#FDF9F5] font-bold text-sm flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-[#FACC15]" />
          Simulasi Scan di Kasir (+15 Poin)
        </button>
      </div>
    </div>
  )
}
