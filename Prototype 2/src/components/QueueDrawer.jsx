import React from 'react'
import { ArrowLeft, ShieldCheck, CheckCircle2, Clock, MapPin } from 'lucide-react'
import { formatRp } from '../data/mockData'
import { useApp } from '../context/AppContext'

export default function QueueDrawer() {
  const { queueDrawerOpen, setQueueDrawerOpen, activeOrder, completeActiveOrder } = useApp()

  if (!queueDrawerOpen || !activeOrder) return null

  const progressPct = activeOrder.stage === 3 ? 100 : activeOrder.stage === 2 ? 75 : 40

  return (
    // B-2 & B-4: Solid full-screen status view rendered outside <main> so NO background menu or scroll bleed or duplicate status button exists
    <div className="absolute inset-0 z-50 bg-[#FDF9F5] flex flex-col animate-slide-up">
      <div className="shrink-0 px-4 py-3.5 bg-[#3B2314] text-[#FDF9F5] flex items-center gap-3">
        <button
          onClick={() => setQueueDrawerOpen(false)}
          aria-label="Kembali ke Menu"
          className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#E5C9A8]">
            Live Queue Tracker • {activeOrder.id}
          </p>
          <h2 className="text-base font-extrabold leading-tight">Status Pesanan Real-Time</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-5">
        {/* Big Queue Comparison Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-white border border-[#EAE0D5] text-center shadow-xs">
            <p className="text-[11px] font-semibold text-[#7A6355]">Barista Memproses</p>
            <p className="text-3xl font-extrabold text-[#3B2314] tabular-nums mt-1">
              #{activeOrder.currentBaristaNumber}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#3B2314] text-[#FDF9F5] text-center shadow-sm">
            <p className="text-[11px] font-semibold text-[#E5C9A8]">Pesananmu</p>
            <p className="text-3xl font-extrabold text-white tabular-nums mt-1">#{activeOrder.myQueueNumber}</p>
          </div>
        </div>

        {/* Linear Progress Bar */}
        <div className="p-4 rounded-2xl bg-white border border-[#EAE0D5]">
          <div className="h-2.5 rounded-full bg-[#EFE5DA] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                activeOrder.stage === 3 ? 'bg-[#1E7E4E]' : 'bg-[#C83228]'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] font-bold text-[#9C8576] mt-2.5">
            <span className={activeOrder.stage >= 1 ? 'text-[#3B2314]' : ''}>Diterima</span>
            <span className={activeOrder.stage >= 2 ? 'text-[#3B2314]' : ''}>Diracik</span>
            <span className={activeOrder.stage >= 3 ? 'text-[#1E7E4E]' : ''}>Siap Diambil</span>
          </div>
        </div>

        {/* Status Banner */}
        {activeOrder.stage === 3 ? (
          <div className="p-4 rounded-2xl bg-[#E6F4EC] border border-[#A7F3D0] text-[#065F46] space-y-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-extrabold">Terverifikasi Barista — Siap Diambil!</p>
                <p className="text-xs mt-0.5">
                  Pesanan sudah di rak Pick-up. Tunjukkan kode{' '}
                  <strong className="font-mono text-sm">{activeOrder.pickupCode}</strong>.
                </p>
              </div>
            </div>
            <button
              onClick={completeActiveOrder}
              className="w-full min-h-[48px] rounded-xl bg-[#1E7E4E] text-white font-bold text-sm flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              Konfirmasi Sudah Diambil
            </button>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-[#FFF8E7] border border-[#F3D9A4] flex items-center justify-between text-xs">
            <span className="font-bold text-[#3B2314] flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#C83228]" />
              {activeOrder.stage === 2
                ? 'Minumanmu sedang diracik sekarang'
                : `Tersisa ${Math.max(1, activeOrder.myQueueNumber - activeOrder.currentBaristaNumber)} antrean lagi`}
            </span>
            <span className="font-extrabold text-[#C83228] tabular-nums">±{activeOrder.estMinutes} mnt</span>
          </div>
        )}

        {/* Outlet & Items Summary */}
        <div className="p-4 rounded-2xl bg-white border border-[#EAE0D5] space-y-2.5 text-xs">
          <p className="font-bold text-[#3B2314] flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#C83228]" />
            {activeOrder.outletName}
          </p>
          <div className="pt-2 border-t border-[#F3ECE3] space-y-1.5">
            {activeOrder.items.map((it) => (
              <div key={it.key} className="flex justify-between gap-2">
                <span className="text-[#3B2314] font-medium">
                  {it.qty}x {it.name}
                </span>
                <span className="tabular-nums text-[#7A6355] shrink-0">{formatRp(it.unitPrice * it.qty)}</span>
              </div>
            ))}
            {activeOrder.discount > 0 && (
              <div className="flex justify-between text-[#1E7E4E] font-bold">
                <span>Diskon Voucher</span>
                <span className="tabular-nums">-{formatRp(activeOrder.discount)}</span>
              </div>
            )}
            <div className="pt-1.5 border-t border-[#F3ECE3] flex justify-between font-extrabold text-[#3B2314]">
              <span>Total Dibayar</span>
              <span className="tabular-nums text-[#C83228]">{formatRp(activeOrder.total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Single clean action to browse menu again (NOT a duplicate "open status" button) */}
      <div className="shrink-0 p-4 bg-white border-t border-[#EAE0D5]">
        <button
          onClick={() => setQueueDrawerOpen(false)}
          className="w-full min-h-[48px] rounded-2xl bg-[#3B2314] text-[#FDF9F5] font-bold text-sm"
        >
          Kembali ke Menu
        </button>
      </div>
    </div>
  )
}
