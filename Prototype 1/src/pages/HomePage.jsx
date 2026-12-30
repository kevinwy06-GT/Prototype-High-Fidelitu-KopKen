import React from 'react'
import {
  MapPin,
  ChevronRight,
  QrCode,
  RotateCcw,
  TicketPercent,
  Sparkles,
  ShoppingBag,
  Truck,
  Users,
  Clock,
  Eye,
  AlertCircle,
  Video,
  Coffee,
} from 'lucide-react'
import { MENU_ITEMS, formatRp, getSpace } from '../data/mockData'
import SpaceBadge from '../components/SpaceBadge'
import { useApp } from '../context/AppContext'

export default function HomePage() {
  const {
    selectedOutlet,
    setOutletSheetOpen,
    setCameraOutletId,
    serviceType,
    setServiceType,
    regularOrders,
    reorderRegular,
    setScanModalOpen,
    points,
    appliedVoucher,
    activeOrder,
    setActiveTab,
    setCustomizingItem,
    simpleMode,
    setSimpleMode,
  } = useApp()

  const featuredItems = MENU_ITEMS.filter((m) =>
    ['kopi-kenangan-mantan', 'butter-croissant'].includes(m.id)
  )

  const selectedSpace = getSpace(selectedOutlet)

  return (
    <div className="px-4 pt-2 pb-6 space-y-3.5">
      {/* Top Brand Header + Simple Mode toggle */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold text-[#6B5A53]">Selamat pagi, Kevin</p>
          <h1 className="text-lg font-extrabold tracking-tight text-[#2B1B17]">Kopi Kenangan</h1>
        </div>
        <button
          onClick={() => setSimpleMode(!simpleMode)}
          title="Mode Sederhana (Teks Besar)"
          className={`min-h-[40px] px-3 rounded-full text-xs font-bold flex items-center gap-1.5 border transition-colors shrink-0 ${
            simpleMode
              ? 'bg-[#2B1B17] text-[#FAF7F2] border-[#2B1B17]'
              : 'bg-white text-[#2B1B17] border-[#E7DFD5]'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          {simpleMode ? 'Teks Besar: ON' : 'Teks Besar'}
        </button>
      </div>

      {/* Unified Card: Gerai, Parkir/Kamera & Mode Layanan (A-3 anti-clutter) */}
      <section className="rounded-2xl bg-white border border-[#E7DFD5] shadow-xs overflow-hidden">
        <button
          onClick={() => setOutletSheetOpen(true)}
          className="w-full p-3.5 text-left flex items-center justify-between gap-3 active:bg-[#FAF7F2] transition-colors"
        >
          <div className="flex items-start gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#F8E2DF] text-[#C83228] flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-bold text-[#6B5A53]">Gerai Aktif</span>
                {selectedOutlet.isNearest ? (
                  <span className="px-1.5 py-0.5 rounded bg-[#E6F4EC] text-[#1E7E4E] text-[10px] font-bold">
                    Terdekat • {selectedOutlet.distance}
                  </span>
                ) : (
                  <span className="px-1.5 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] text-[10px] font-bold">
                    {selectedOutlet.distance}
                  </span>
                )}
              </div>
              <p className="font-bold text-sm text-[#2B1B17] mt-0.5">{selectedOutlet.name}</p>
              <p className="text-[11px] text-[#6B5A53] flex items-center gap-1.5 mt-0.5">
                <Users className="w-3 h-3" />
                <span>
                  Antrean {selectedOutlet.crowd} (±{selectedOutlet.estMinutes} mnt)
                </span>
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#9A8B82] shrink-0" />
        </button>

        {selectedSpace && (
          <button
            onClick={() => setCameraOutletId(selectedOutlet.id)}
            className="w-full px-3.5 py-2.5 border-t border-[#F3ECE3] bg-[#FCF9F5] flex items-center justify-between gap-2 text-left active:bg-[#F5EFE6] transition-colors"
          >
            <SpaceBadge outlet={selectedOutlet} />
            <span className="text-xs font-bold text-[#C83228] flex items-center gap-1 shrink-0">
              <Video className="w-3.5 h-3.5" /> Kamera
            </span>
          </button>
        )}

        <div className="p-2 border-t border-[#F3ECE3] bg-[#FAF7F2]">
          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => setServiceType('pickup')}
              className={`min-h-[42px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                serviceType === 'pickup'
                  ? 'bg-[#2B1B17] text-white shadow-xs'
                  : 'bg-white text-[#6B5A53] border border-[#E7DFD5]'
              }`}
            >
              <ShoppingBag className={`w-4 h-4 ${serviceType === 'pickup' ? 'text-[#E5C9A8]' : 'text-[#C83228]'}`} />
              Pick-up
            </button>
            <button
              onClick={() => setServiceType('delivery')}
              className={`min-h-[42px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                serviceType === 'delivery'
                  ? 'bg-[#2B1B17] text-white shadow-xs'
                  : 'bg-white text-[#6B5A53] border border-[#E7DFD5]'
              }`}
            >
              <Truck className={`w-4 h-4 ${serviceType === 'delivery' ? 'text-[#E5C9A8]' : 'text-[#C83228]'}`} />
              Delivery
            </button>
          </div>
        </div>
      </section>

      {/* Active Order Live Queue Mini-Tracker */}
      {activeOrder && (
        <button
          onClick={() => setActiveTab('orders')}
          className="w-full p-3.5 rounded-2xl bg-[#2B1B17] text-[#FAF7F2] text-left shadow-md flex items-center justify-between gap-3"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C9A8]">
                {activeOrder.stage === 3 ? 'Siap Diambil!' : 'Live Antrean'}
              </span>
            </div>
            <p className="font-bold text-sm mt-1 tabular-nums">
              {activeOrder.stage === 3
                ? `Pesanan #${activeOrder.myQueueNumber} terverifikasi barista`
                : `Barista #${activeOrder.currentBaristaNumber} • Pesananmu #${activeOrder.myQueueNumber}`}
            </p>
            <p className="text-xs text-[#D7C9BA] mt-0.5 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {activeOrder.stage === 3
                ? `Kode Ambil: ${activeOrder.pickupCode}`
                : `Estimasi ±${activeOrder.estMinutes} menit`}
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#E5C9A8] shrink-0" />
        </button>
      )}

      {/* 2-Column Familiar Quick Actions: Scan Member & Promo (A-3 simplified) */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          onClick={() => setScanModalOpen(true)}
          className="p-3.5 rounded-2xl bg-[#2B1B17] text-[#FAF7F2] text-left flex flex-col justify-between min-h-[96px] active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center justify-between">
            <span className="p-2 rounded-xl bg-white/10">
              <QrCode className="w-4 h-4 text-[#E5C9A8]" />
            </span>
            <span className="text-xs font-extrabold text-[#FBBF24] tabular-nums">{points} pt</span>
          </div>
          <div className="mt-2">
            <p className="text-sm font-extrabold">Scan Member</p>
            <p className="text-[11px] text-[#D7C9BA]">Tunjukkan ke kasir</p>
          </div>
        </button>

        <button
          onClick={() => setActiveTab('promo')}
          className="p-3.5 rounded-2xl bg-[#FFF3F1] border border-[#F4C7C3] text-[#2B1B17] text-left flex flex-col justify-between min-h-[96px] active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center justify-between">
            <span className="p-2 rounded-xl bg-[#C83228] text-white">
              <TicketPercent className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-extrabold text-[#C83228] bg-white px-2 py-0.5 rounded-full">
              {appliedVoucher ? '1/1 Aktif' : '5 Aktif'}
            </span>
          </div>
          <div className="mt-2">
            <p className="text-sm font-extrabold">Promo & Voucher</p>
            <p className="text-[11px] text-[#6B5A53]">
              {appliedVoucher ? appliedVoucher.code : 'Maks. 1 voucher'}
            </p>
          </div>
        </button>
      </div>

      {/* Pesanan Reguler 1-Tap Reorder (A-5 readable wrapping in Simple Mode) */}
      {regularOrders.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-1.5">
            <h2 className="text-sm font-extrabold text-[#2B1B17]">Pesanan Reguler</h2>
            <span className="text-[11px] font-semibold text-[#6B5A53]">1 ketuk pesan</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white border border-[#E7DFD5] flex items-center gap-3">
            <img
              src={regularOrders[0].image}
              alt={regularOrders[0].name}
              className="w-14 h-14 rounded-xl object-cover bg-[#EFE7DD] shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className={`font-bold text-sm text-[#2B1B17] leading-snug ${simpleMode ? '' : 'truncate'}`}>
                {regularOrders[0].name}
              </p>
              <p className={`text-[11px] text-[#6B5A53] mt-0.5 leading-snug ${simpleMode ? '' : 'line-clamp-2'}`}>
                {regularOrders[0].size} • {regularOrders[0].ice} • {regularOrders[0].sugar}
                {regularOrders[0].toppings?.length ? ` • ${regularOrders[0].toppings.join(', ')}` : ''}
              </p>
              <p className="text-xs font-extrabold text-[#C83228] mt-1 tabular-nums">
                {formatRp(regularOrders[0].unitPrice)}
              </p>
            </div>
            <button
              onClick={() => reorderRegular(regularOrders[0])}
              className="min-h-[48px] px-3.5 rounded-xl bg-[#C83228] hover:bg-[#A92820] text-white text-xs font-bold flex items-center gap-1.5 shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Pesan
            </button>
          </div>
        </section>
      )}

      {/* Primary Action CTA */}
      <button
        onClick={() => setActiveTab('menu')}
        className="w-full min-h-[52px] px-4 rounded-2xl bg-[#C83228] hover:bg-[#A92820] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
      >
        <Coffee className="w-4 h-4" />
        Pesan Menu Sekarang
      </button>

      {/* Focused 2-item Picks (only in standard mode) */}
      {!simpleMode && (
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-extrabold text-[#2B1B17] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#D48A29]" />
              Favorit Minggu Ini
            </h2>
            <button
              onClick={() => setActiveTab('menu')}
              className="text-xs font-bold text-[#C83228] min-h-[36px] px-2"
            >
              Semua Menu
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {featuredItems.map((item) => {
              const isOut = selectedOutlet.outOfStockIds.includes(item.id)
              return (
                <button
                  key={item.id}
                  disabled={isOut}
                  onClick={() => setCustomizingItem(item)}
                  className={`p-2.5 rounded-2xl bg-white border border-[#E7DFD5] text-left flex flex-col transition-all ${
                    isOut ? 'opacity-60 cursor-not-allowed' : 'active:scale-[0.98]'
                  }`}
                >
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-24 rounded-xl object-cover bg-[#EFE7DD]"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/95 text-[#2B1B17] text-[10px] font-bold shadow-xs">
                      {item.tag}
                    </span>
                  </div>
                  <p className="font-bold text-xs text-[#2B1B17] mt-2 line-clamp-1">{item.name}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#C83228] tabular-nums">
                      {formatRp(item.price)}
                    </span>
                    {isOut && (
                      <span className="text-[10px] font-bold text-[#B91C1C] flex items-center gap-0.5">
                        <AlertCircle className="w-3 h-3" /> Habis
                      </span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
