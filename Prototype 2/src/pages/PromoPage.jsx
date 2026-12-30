import React, { useState } from 'react'
import { Search, TicketPercent, CheckCircle2, Sparkles, Clock } from 'lucide-react'
import { VOUCHERS, formatRp, calculateVoucherDiscount } from '../data/mockData'
import { useApp } from '../context/AppContext'

const FILTERS = ['Semua', 'Pick-up', 'Delivery', 'Harian', 'Bundling', 'Member']

export default function PromoPage() {
  const { appliedVoucher, applyVoucher, bestVoucher, cart, subtotal, serviceType, setCheckoutOpen, showToast } =
    useApp()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('Semua')

  const filtered = VOUCHERS.filter((v) => {
    const matchF = filter === 'Semua' || v.category === filter
    const matchQ =
      v.title.toLowerCase().includes(query.toLowerCase()) ||
      v.code.toLowerCase().includes(query.toLowerCase())
    return matchF && matchQ
  })

  function handleSelect(v) {
    applyVoucher(v)
    if (cart.length > 0) {
      setCheckoutOpen(true)
    } else {
      showToast(`Voucher ${v.code} siap dipakai! Otomatis terpasang di Checkout.`, 'success')
    }
  }

  return (
    <div className="px-4 pt-3 pb-36 space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-[#3B2314]">Promo & Voucher</h1>
        <p className="text-xs text-[#7A6355]">
          Voucher paling hemat juga <strong>otomatis terpasang</strong> di Checkout.
        </p>
      </div>

      {/* Auto-Best Suggestion Card */}
      {bestVoucher && (
        <div className="p-4 rounded-2xl bg-[#3B2314] text-[#FDF9F5] flex items-center justify-between gap-3 shadow-sm">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#FBBF24] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Rekomendasi Paling Hemat
            </p>
            <p className="font-bold text-sm mt-0.5">{bestVoucher.voucher.title}</p>
            <p className="text-xs text-[#E5D3C2] tabular-nums">
              Langsung hemat {formatRp(bestVoucher.saving)} untuk keranjangmu
            </p>
          </div>
          <button
            onClick={() => handleSelect(bestVoucher.voucher)}
            className="min-h-[42px] px-4 rounded-xl bg-[#C83228] text-white text-xs font-bold shrink-0"
          >
            Pakai
          </button>
        </div>
      )}

      <div className="relative">
        <Search className="w-4 h-4 text-[#8C7566] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari kode promo..."
          className="w-full min-h-[46px] pl-10 pr-4 rounded-2xl bg-white border border-[#EAE0D5] text-sm text-[#3B2314] focus:border-[#6F4529] focus:outline-none"
        />
      </div>

      {/* Wrapped filter chips so NO label is clipped at right edge */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`min-h-[36px] px-3.5 rounded-full text-xs font-bold transition-colors ${
              filter === f
                ? 'bg-[#6F4529] text-white'
                : 'bg-white text-[#6F4529] border border-[#EAE0D5]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((v) => {
          const isApplied = appliedVoucher?.id === v.id
          const saving = cart.length > 0 ? calculateVoucherDiscount(v, subtotal, serviceType) : 0
          return (
            <div
              key={v.id}
              className={`p-4 rounded-2xl border-2 transition-all ${
                isApplied ? 'border-[#1E7E4E] bg-[#F2FBF6]' : 'border-[#EAE0D5] bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FDF1EF] text-[#C83228] flex items-center justify-center shrink-0">
                    <TicketPercent className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase text-[#C83228]">
                      {v.badge} • {v.code}
                    </span>
                    <h2 className="font-bold text-sm text-[#3B2314]">{v.title}</h2>
                  </div>
                </div>
                {isApplied && <CheckCircle2 className="w-5 h-5 text-[#1E7E4E] shrink-0" />}
              </div>

              <p className="text-xs text-[#7A6355] mt-2">{v.subtitle}</p>

              <div className="mt-3 pt-3 border-t border-[#F3ECE3] flex items-center justify-between">
                <div className="text-[11px] text-[#7A6355]">
                  <p className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {v.expiry}
                  </p>
                  <p className="font-semibold text-[#3B2314] tabular-nums mt-0.5">
                    Min. {formatRp(v.minSpend)}
                    {saving > 0 && <span className="text-[#1E7E4E]"> • Hemat {formatRp(saving)}</span>}
                  </p>
                </div>
                <button
                  onClick={() => (isApplied ? applyVoucher(null) : handleSelect(v))}
                  className={`min-h-[40px] px-4 rounded-xl text-xs font-bold ${
                    isApplied ? 'bg-[#E6F4EC] text-[#1E7E4E]' : 'bg-[#3B2314] text-white'
                  }`}
                >
                  {isApplied ? 'Lepas' : 'Pakai'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
