import React, { useState } from 'react'
import {
  MapPin,
  ChevronDown,
  Menu,
  QrCode,
  Search,
  Plus,
  AlertCircle,
  Users,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { MENU_ITEMS, formatRp } from '../data/mockData'
import { useApp } from '../context/AppContext'

const CATEGORIES = ['Semua', 'Kopi', 'Non-Kopi', 'Pastry']

export default function OrderHomePage() {
  const {
    selectedOutlet,
    setOutletModalOpen,
    setQuickDrawerOpen,
    serviceType,
    setServiceType,
    setScanModalOpen,
    regularOrders,
    reorderRegular,
    setCustomizingItem,
    focusMode,
  } = useApp()

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Semua')

  const filtered = MENU_ITEMS.filter((item) => {
    const matchCat = category === 'Semua' || item.category === category
    const matchQ =
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase())
    return matchCat && matchQ
  })

  return (
    <div className="pb-36">
      {/* Rich Coffee-Brown Brand Header Band (B-5 identity + B-3 drawer button) */}
      <header className="bg-[#3B2314] text-[#FDF9F5] px-4 pt-2 pb-4 rounded-b-3xl shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => setQuickDrawerOpen(true)}
            aria-label="Buka drawer fitur"
            className="min-h-[42px] px-3 rounded-xl bg-white/12 hover:bg-white/20 flex items-center gap-1.5 text-xs font-bold text-[#FDF9F5] shrink-0"
          >
            <Menu className="w-4 h-4" />
            Fitur
          </button>

          <button
            onClick={() => setOutletModalOpen(true)}
            className="flex-1 min-w-0 px-2 text-center"
          >
            <div className="inline-flex items-center justify-center gap-1 max-w-full">
              <MapPin className="w-3.5 h-3.5 text-[#FBBF24] shrink-0" />
              <span className="font-extrabold text-sm truncate">
                {selectedOutlet.name.replace('Kopi Kenangan ', '')}
              </span>
              <ChevronDown className="w-4 h-4 text-[#E5C9A8] shrink-0" />
            </div>
            <p className="text-[10px] text-[#E5D3C2] flex items-center justify-center gap-1 mt-0.5">
              <span className="tabular-nums font-semibold">{selectedOutlet.distance}</span>
              <span>•</span>
              <Users className="w-3 h-3" />
              <span>
                {selectedOutlet.crowd} (±{selectedOutlet.estMinutes} mnt)
              </span>
            </p>
          </button>

          <button
            onClick={() => setScanModalOpen(true)}
            aria-label="QR Member"
            className="min-h-[42px] w-[42px] rounded-xl bg-[#FDF9F5] text-[#3B2314] flex items-center justify-center shrink-0 shadow-xs"
          >
            <QrCode className="w-5 h-5 text-[#C83228]" />
          </button>
        </div>

        {/* Clean Segmented Pick-up / Delivery Switch */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-black/25 rounded-2xl">
          <button
            onClick={() => setServiceType('pickup')}
            className={`min-h-[40px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              serviceType === 'pickup' ? 'bg-[#FDF9F5] text-[#3B2314]' : 'text-[#E5D3C2]'
            }`}
          >
            <ShoppingBag className={`w-3.5 h-3.5 ${serviceType === 'pickup' ? 'text-[#C83228]' : ''}`} />
            Pick-up
          </button>
          <button
            onClick={() => setServiceType('delivery')}
            className={`min-h-[40px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              serviceType === 'delivery' ? 'bg-[#FDF9F5] text-[#3B2314]' : 'text-[#E5D3C2]'
            }`}
          >
            <Truck className={`w-3.5 h-3.5 ${serviceType === 'delivery' ? 'text-[#C83228]' : ''}`} />
            Delivery
          </button>
        </div>
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* Focus Mode Highlight Card for Regular Order (Persona 3) */}
        {focusMode && regularOrders.length > 0 && (
          <div className="p-4 rounded-2xl bg-white border-2 border-[#3B2314] space-y-2 shadow-xs">
            <p className="text-xs font-extrabold text-[#C83228] uppercase">Pesanan Langganan Anda</p>
            <p className="font-extrabold text-base text-[#3B2314]">{regularOrders[0].name}</p>
            <p className="text-xs text-[#7A6355]">
              {regularOrders[0].size} • {regularOrders[0].ice} • {regularOrders[0].sugar} •{' '}
              {regularOrders[0].toppings?.join(', ')}
            </p>
            <button
              onClick={() => reorderRegular(regularOrders[0])}
              className="w-full min-h-[48px] rounded-xl bg-[#C83228] text-white font-bold text-sm mt-1"
            >
              Pesan Sekarang — {formatRp(regularOrders[0].unitPrice)}
            </button>
          </div>
        )}

        {/* Spacious Search & Category Tabs */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8C7566] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari menu kopi atau pastry..."
              className="w-full min-h-[46px] pl-10 pr-4 rounded-2xl bg-white border border-[#EAE0D5] focus:border-[#6F4529] text-sm text-[#3B2314] focus:outline-none transition-colors"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = category === cat
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[38px] px-4 rounded-full text-xs font-bold shrink-0 transition-colors ${
                    active
                      ? 'bg-[#6F4529] text-white'
                      : 'bg-white text-[#6F4529] border border-[#EAE0D5]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Clean Spacious Menu Cards */}
        <div className="space-y-3">
          {filtered.map((item) => {
            const isOut = selectedOutlet.outOfStockIds.includes(item.id)
            return (
              <div
                key={item.id}
                className={`p-3.5 rounded-2xl bg-white border border-[#EAE0D5] flex items-center gap-3.5 shadow-xs ${
                  isOut ? 'opacity-65' : ''
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="font-bold text-sm text-[#3B2314]">{item.name}</h3>
                    {isOut ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEE2E2] text-[#B91C1C] text-[10px] font-bold">
                        <AlertCircle className="w-3 h-3" /> Habis
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold text-[#6F4529] bg-[#F5EDE4] px-2 py-0.5 rounded-full">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#7A6355] line-clamp-2 mt-1 leading-relaxed">{item.description}</p>
                  <p className="font-extrabold text-sm text-[#C83228] mt-2 tabular-nums">{formatRp(item.price)}</p>
                </div>

                <div className="relative shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`w-24 h-24 rounded-2xl object-cover bg-[#EFE5DA] ${isOut ? 'grayscale' : ''}`}
                  />
                  <button
                    disabled={isOut}
                    onClick={() => setCustomizingItem(item)}
                    aria-label={`Tambah ${item.name}`}
                    className={`absolute -bottom-2 right-2 min-w-[40px] min-h-[38px] px-3 rounded-full shadow-md flex items-center justify-center gap-1 text-xs font-bold transition-transform ${
                      isOut
                        ? 'bg-[#E5DBD0] text-[#9C8576] cursor-not-allowed'
                        : 'bg-[#3B2314] text-white active:scale-95'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                    {!isOut && 'Pilih'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
