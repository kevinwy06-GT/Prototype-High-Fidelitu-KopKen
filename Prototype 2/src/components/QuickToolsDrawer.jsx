import React from 'react'
import { X, QrCode, RotateCcw, Clock, Video, TicketPercent, MapPin, ChevronRight } from 'lucide-react'
import { SCHEDULE_SLOTS, formatRp, getSpace } from '../data/mockData'
import SpaceBadge from './SpaceBadge'
import { useApp } from '../context/AppContext'

export default function QuickToolsDrawer() {
  const {
    quickDrawerOpen,
    setQuickDrawerOpen,
    selectedOutlet,
    setOutletModalOpen,
    setCameraOutletId,
    points,
    setScanModalOpen,
    regularOrders,
    reorderRegular,
    scheduleSlot,
    setScheduleSlot,
    serviceType,
    appliedVoucher,
    navigateTab,
  } = useApp()

  if (!quickDrawerOpen) return null

  const selectedSpace = getSpace(selectedOutlet)

  return (
    <div
      className="absolute inset-0 z-50 flex bg-black/55 animate-fade-in"
      onClick={() => setQuickDrawerOpen(false)}
    >
      <aside
        className="w-[315px] max-w-[88%] h-full bg-[#FDF9F5] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Coffee-brown Drawer Header */}
        <div className="shrink-0 px-4 py-4 bg-[#3B2314] text-[#FDF9F5] flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#E5C9A8]">Menu Fitur Cepat</p>
            <h2 className="text-base font-extrabold">Kopi Kenangan</h2>
          </div>
          <button
            onClick={() => setQuickDrawerOpen(false)}
            aria-label="Tutup drawer fitur"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Drawer Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
          {/* 1. Member & QR */}
          <div className="p-3.5 rounded-2xl bg-[#3B2314] text-[#FDF9F5] space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#E5C9A8]">Kenangan Points</span>
              <span className="text-sm font-extrabold text-[#FBBF24] tabular-nums">{points} pt</span>
            </div>
            <button
              onClick={() => {
                setQuickDrawerOpen(false)
                setScanModalOpen(true)
              }}
              className="w-full min-h-[46px] px-3 rounded-xl bg-[#FDF9F5] text-[#3B2314] font-extrabold text-xs flex items-center justify-center gap-2"
            >
              <QrCode className="w-4 h-4 text-[#C83228]" />
              Buka QR Member Layar Penuh
            </button>
          </div>

          {/* 2. Pesanan Reguler 1-Tap */}
          {regularOrders.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-white border border-[#EAE0D5] space-y-2">
              <p className="text-xs font-extrabold text-[#3B2314]">Pesanan Reguler (1-Tap)</p>
              <div className="flex items-start gap-2.5">
                <img
                  src={regularOrders[0].image}
                  alt={regularOrders[0].name}
                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-[#3B2314] leading-snug">{regularOrders[0].name}</p>
                  <p className="text-[11px] text-[#7A6355] mt-0.5 leading-snug">
                    {regularOrders[0].size} • {regularOrders[0].ice} • {regularOrders[0].sugar}
                  </p>
                  <p className="text-xs font-extrabold text-[#C83228] tabular-nums mt-1">
                    {formatRp(regularOrders[0].unitPrice)}
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setQuickDrawerOpen(false)
                  reorderRegular(regularOrders[0])
                }}
                className="w-full min-h-[44px] rounded-xl bg-[#C83228] text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Pesan Ulang Sekarang
              </button>
            </div>
          )}

          {/* 3. Gerai, Parkir/Meja & Kamera */}
          <div className="p-3.5 rounded-2xl bg-white border border-[#EAE0D5] space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#7A6355] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#C83228]" /> Gerai Aktif
                </p>
                <p className="text-xs font-extrabold text-[#3B2314] mt-0.5">{selectedOutlet.name}</p>
                <p className="text-[11px] text-[#7A6355]">
                  {selectedOutlet.distance} • Antrean {selectedOutlet.crowd} (±{selectedOutlet.estMinutes} mnt)
                </p>
              </div>
              <button
                onClick={() => {
                  setQuickDrawerOpen(false)
                  setOutletModalOpen(true)
                }}
                className="text-xs font-bold text-[#C83228] shrink-0"
              >
                Ubah
              </button>
            </div>

            {selectedSpace && (
              <div className="pt-2 border-t border-[#F3ECE3] space-y-2">
                <SpaceBadge outlet={selectedOutlet} />
                <button
                  onClick={() => {
                    setQuickDrawerOpen(false)
                    setCameraOutletId(selectedOutlet.id)
                  }}
                  className="w-full min-h-[42px] rounded-xl bg-[#FDF9F5] border border-[#DFD2C3] text-xs font-bold text-[#3B2314] flex items-center justify-center gap-1.5"
                >
                  <Video className="w-4 h-4 text-[#C83228]" />
                  Lihat Kamera {selectedSpace.label}
                </button>
              </div>
            )}
          </div>

          {/* 4. Jadwal Pengambilan */}
          {serviceType === 'pickup' && (
            <div className="p-3.5 rounded-2xl bg-white border border-[#EAE0D5] space-y-2">
              <p className="text-xs font-extrabold text-[#3B2314] flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#6F4529]" /> Jadwal Ambil (Pick-up)
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {SCHEDULE_SLOTS.map((slot) => {
                  const active = scheduleSlot === slot.id
                  return (
                    <button
                      key={slot.id}
                      onClick={() => setScheduleSlot(slot.id)}
                      className={`min-h-[40px] px-2.5 rounded-xl text-[11px] font-bold border transition-colors ${
                        active
                          ? 'bg-[#3B2314] text-white border-[#3B2314]'
                          : 'bg-[#FDF9F5] text-[#6F4529] border-[#EAE0D5]'
                      }`}
                    >
                      {slot.label}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* 5. Pintasan Promo */}
          <button
            onClick={() => navigateTab('promo')}
            className="w-full p-3.5 rounded-2xl bg-[#FDF1EF] border border-[#F3C9C5] flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#C83228] text-white flex items-center justify-center shrink-0">
                <TicketPercent className="w-4 h-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-[#3B2314]">Promo & Voucher</p>
                <p className="text-[11px] text-[#7A6355]">
                  {appliedVoucher ? `Aktif: ${appliedVoucher.code}` : 'Otomatis dicari di Checkout'}
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#C83228] shrink-0" />
          </button>
        </div>
      </aside>
    </div>
  )
}
