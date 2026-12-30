import React from 'react'
import { Coffee, TicketPercent, User, Wifi, Battery, Signal, ShoppingBag, ChevronUp, Clock } from 'lucide-react'
import { formatRp } from '../data/mockData'
import { useApp } from '../context/AppContext'

const NAV_ITEMS = [
  { id: 'order', label: 'Pesan', icon: Coffee },
  { id: 'promo', label: 'Promo', icon: TicketPercent },
  { id: 'me', label: 'Saya', icon: User },
]

export default function MobileShell({ children, overlays }) {
  const {
    activeTab,
    navigateTab,
    cart,
    grandTotal,
    setCheckoutOpen,
    activeOrder,
    setQueueDrawerOpen,
    focusMode,
    toast,
    customizingItem,
    checkoutOpen,
    queueDrawerOpen,
    scanModalOpen,
    outletModalOpen,
    cameraOutletId,
    quickDrawerOpen,
  } = useApp()

  const totalItems = cart.reduce((s, i) => s + i.qty, 0)
  // B-4: Hide floating live queue pill & cart bar whenever Status Pesanan or any full-screen overlay is open
  const hideFloating = Boolean(
    customizingItem ||
      checkoutOpen ||
      queueDrawerOpen ||
      scanModalOpen ||
      outletModalOpen ||
      cameraOutletId ||
      quickDrawerOpen
  )

  return (
    <div className="min-h-screen w-full flex items-center justify-center sm:py-4 sm:px-4">
      <div
        className={`relative w-full sm:w-[390px] h-screen sm:h-[min(844px,calc(100vh-32px))] bg-[#FDF9F5] sm:rounded-[40px] sm:shadow-[0_24px_70px_rgba(59,35,20,0.24)] sm:border-[6px] sm:border-[#3B2314] flex flex-col overflow-hidden ${
          focusMode ? 'focus-mode' : ''
        }`}
      >
        {/* Warm Coffee Brand Status Bar (B-5) */}
        <div className="shrink-0 h-11 px-6 flex items-center justify-between bg-[#3B2314] text-[#FDF9F5] text-xs font-semibold select-none z-20">
          <span className="tabular-nums">09:45</span>
          <div className="hidden sm:block w-24 h-5 bg-[#23140B] rounded-full" />
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Main Scrollable Content */}
        <main className="flex-1 overflow-y-auto no-scrollbar relative bg-[#FDF9F5]">{children}</main>

        {/* Toast positioned cleanly at bottom above Nav / Floating Bar so headers are never obscured */}
        {toast && (
          <div
            className={`absolute left-4 right-4 z-[60] animate-fade-in pointer-events-none ${
              !hideFloating && (activeOrder || totalItems > 0)
                ? activeOrder && totalItems > 0
                  ? 'bottom-[198px]'
                  : 'bottom-[138px]'
                : 'bottom-[82px]'
            }`}
          >
            <div
              className={`px-4 py-3 rounded-2xl shadow-lg text-xs font-semibold ${
                toast.type === 'error'
                  ? 'bg-[#991B1B] text-white'
                  : toast.type === 'success'
                  ? 'bg-[#1E7E4E] text-white'
                  : 'bg-[#3B2314] text-[#FDF9F5]'
              }`}
            >
              {toast.message}
            </div>
          </div>
        )}

        {/* Prototype 2 Signature: Floating Live Queue Pill & Floating Cart Bar */}
        {!hideFloating && (activeOrder || totalItems > 0) && (
          <div className="absolute bottom-[78px] left-4 right-4 z-30 space-y-2">
            {activeOrder && (
              <button
                onClick={() => setQueueDrawerOpen(true)}
                className="w-full min-h-[50px] px-4 py-2.5 rounded-2xl bg-[#3B2314] text-white shadow-lg flex items-center justify-between gap-2 border border-[#5B3820]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      activeOrder.stage === 3 ? 'bg-[#4ADE80]' : 'bg-[#FACC15] animate-pulse'
                    }`}
                  />
                  <div className="text-left min-w-0">
                    <p className="text-xs font-bold truncate tabular-nums">
                      {activeOrder.stage === 3
                        ? `Siap Diambil • Kode ${activeOrder.pickupCode}`
                        : `Barista #${activeOrder.currentBaristaNumber} → Kamu #${activeOrder.myQueueNumber}`}
                    </p>
                    <p className="text-[10px] text-[#E5D3C2] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {activeOrder.stage === 3
                        ? 'Terverifikasi siap di counter'
                        : `Estimasi ±${activeOrder.estMinutes} menit • Ketuk lihat detail`}
                    </p>
                  </div>
                </div>
                <ChevronUp className="w-4 h-4 text-[#E5D3C2] shrink-0" />
              </button>
            )}

            {totalItems > 0 && (
              <button
                onClick={() => setCheckoutOpen(true)}
                className="w-full min-h-[52px] px-4 rounded-2xl bg-[#C83228] hover:bg-[#A92820] text-white shadow-lg flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-4 h-4" />
                  <span className="text-sm font-bold tabular-nums">{totalItems} item</span>
                  <span className="text-xs text-white/85">• Checkout</span>
                </div>
                <span className="text-sm font-extrabold tabular-nums">{formatRp(grandTotal)}</span>
              </button>
            )}
          </div>
        )}

        {/* Streamlined 3-Tab HIG Bottom Navigation (warm espresso identity) */}
        <nav
          aria-label="Navigasi utama"
          className="shrink-0 bg-white border-t border-[#EAE0D5] px-6 pt-2 pb-3 sm:pb-4 z-30"
        >
          <div className="grid grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTab(item.id)}
                  className={`min-h-[48px] rounded-2xl flex flex-col items-center justify-center gap-1 transition-colors ${
                    isActive ? 'text-[#C83228] bg-[#FDF1EF]' : 'text-[#7A6355]'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 1.8} />
                  <span className={`text-[11px] ${isActive ? 'font-bold text-[#3B2314]' : 'font-medium'}`}>
                    {item.label}
                  </span>
                </button>
              )
            })}
          </div>
        </nav>

        {/* Full-screen overlays & drawers rendered OUTSIDE scrollable <main> to prevent scroll bleed */}
        {overlays}
      </div>
    </div>
  )
}
