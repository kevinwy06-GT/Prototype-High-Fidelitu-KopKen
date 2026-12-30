import React, { useState } from 'react'
import {
  ArrowLeft,
  MapPin,
  Clock,
  Sparkles,
  Plus,
  Minus,
  Trash2,
  AlertTriangle,
  RefreshCw,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react'
import { MENU_ITEMS, SCHEDULE_SLOTS, formatRp } from '../data/mockData'
import { useApp } from '../context/AppContext'

const PAYMENTS = [
  { id: 'qris', label: 'QRIS Instan', sub: 'Tanpa biaya admin' },
  { id: 'gopay', label: 'GoPay', sub: 'Terhubung' },
  { id: 'ovo', label: 'OVO', sub: 'Cashback poin' },
  { id: 'bca', label: 'BCA Virtual Account', sub: 'Otomatis' },
]

export default function CheckoutPage() {
  const {
    checkoutOpen,
    setCheckoutOpen,
    cart,
    updateCartQty,
    removeCartItem,
    addToCart,
    selectedOutlet,
    setOutletModalOpen,
    serviceType,
    setServiceType,
    scheduleSlot,
    setScheduleSlot,
    deliveryAddress,
    setDeliveryAddress,
    subtotal,
    deliveryFee,
    discount,
    grandTotal,
    appliedVoucher,
    applyVoucher,
    autoAppliedVoucher,
    bestVoucher,
    setActiveTab,
    placeOrder,
  } = useApp()

  const [paymentMethod, setPaymentMethod] = useState('qris')
  const [addressError, setAddressError] = useState('')
  const [paymentError, setPaymentError] = useState(false)
  const [isPaying, setIsPaying] = useState(false)

  if (!checkoutOpen) return null

  const hasPastry = cart.some((c) => MENU_ITEMS.find((m) => m.id === c.menuId)?.category === 'Pastry')
  const pastryList = MENU_ITEMS.filter(
    (m) => m.category === 'Pastry' && !selectedOutlet.outOfStockIds.includes(m.id)
  ).slice(0, 2)

  function handlePay() {
    if (serviceType === 'delivery' && deliveryAddress.trim().length < 8) {
      setAddressError('Alamat antar minimal 8 karakter agar kurir mudah menemukan lokasi.')
      return
    }
    setAddressError('')
    setIsPaying(true)
    setPaymentError(false)
    setTimeout(() => {
      setIsPaying(false)
      placeOrder({ paymentMethod })
    }, 600)
  }

  return (
    <div className="absolute inset-0 z-40 bg-[#FDF9F5] flex flex-col animate-slide-up">
      <div className="shrink-0 px-4 py-3 bg-[#3B2314] text-[#FDF9F5] flex items-center gap-3">
        <button
          onClick={() => setCheckoutOpen(false)}
          aria-label="Kembali"
          className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div>
          <h1 className="text-base font-extrabold">Checkout</h1>
          <p className="text-xs text-[#E5D3C2]">{cart.reduce((s, i) => s + i.qty, 0)} item</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        {cart.length === 0 ? (
          <div className="py-16 text-center space-y-2 bg-white rounded-2xl border border-[#EAE0D5]">
            <p className="font-bold text-base text-[#3B2314]">Keranjang kosong</p>
            <button
              onClick={() => setCheckoutOpen(false)}
              className="mt-2 min-h-[46px] px-6 rounded-2xl bg-[#3B2314] text-white text-xs font-bold"
            >
              Pilih Menu
            </button>
          </div>
        ) : (
          <>
            {/* Outlet & Delivery */}
            <section className="p-4 rounded-2xl bg-white border border-[#EAE0D5] space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-[#C83228] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm text-[#3B2314]">{selectedOutlet.name}</p>
                    <p className="text-xs text-[#7A6355]">
                      {selectedOutlet.distance} • Antrean {selectedOutlet.crowd} (±{selectedOutlet.estMinutes} mnt)
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setOutletModalOpen(true)}
                  className="text-xs font-bold text-[#C83228] min-h-[36px] px-2"
                >
                  Ubah
                </button>
              </div>

              {selectedOutlet.distanceMeters > 2000 && (
                <div className="p-3 rounded-xl bg-[#FEF3C7] text-[#92400E] text-xs flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Gerai berjarak {selectedOutlet.distance}. Pertimbangkan gerai terdekat (350 m).</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                {['pickup', 'delivery'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setServiceType(t)}
                    className={`min-h-[40px] rounded-xl text-xs font-bold ${
                      serviceType === t
                        ? 'bg-[#3B2314] text-white'
                        : 'bg-[#FDF9F5] text-[#7A6355] border border-[#EAE0D5]'
                    }`}
                  >
                    {t === 'pickup' ? 'Pick-up' : 'Delivery (+Rp8rb)'}
                  </button>
                ))}
              </div>

              {serviceType === 'delivery' && (
                <div>
                  <input
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => {
                      setDeliveryAddress(e.target.value)
                      if (addressError) setAddressError('')
                    }}
                    placeholder="Alamat antar lengkap..."
                    className={`w-full min-h-[44px] px-3 rounded-xl border text-xs bg-[#FDF9F5] ${
                      addressError ? 'border-[#B91C1C]' : 'border-[#DFD2C3]'
                    }`}
                  />
                  {addressError && <p className="text-[11px] text-[#B91C1C] mt-1 font-medium">{addressError}</p>}
                </div>
              )}

              {serviceType === 'pickup' && (
                <div className="pt-1">
                  <p className="text-[11px] font-bold text-[#7A6355] mb-1.5 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Waktu Ambil
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SCHEDULE_SLOTS.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setScheduleSlot(s.id)}
                        className={`min-h-[40px] px-3 rounded-xl text-xs font-bold border ${
                          scheduleSlot === s.id
                            ? 'bg-[#FDF9F5] border-[#3B2314] text-[#3B2314]'
                            : 'bg-white border-[#EAE0D5] text-[#7A6355]'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* B-1: Auto-Applied Best Voucher Card */}
            {appliedVoucher && discount > 0 ? (
              <div className="p-4 rounded-2xl bg-[#E6F4EC] border border-[#A7F3D0] space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#1E7E4E] shrink-0 mt-0.5" />
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-white text-[#1E7E4E] text-[10px] font-extrabold">
                        {autoAppliedVoucher ? 'Otomatis Dipilih • Paling Hemat' : 'Voucher Aktif'}
                      </span>
                      <p className="text-xs font-extrabold text-[#065F46] mt-1">
                        {appliedVoucher.code} — Hemat {formatRp(discount)}!
                      </p>
                      <p className="text-[11px] text-[#047857]">{appliedVoucher.title}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setCheckoutOpen(false)
                      setActiveTab('promo')
                    }}
                    className="flex-1 min-h-[38px] rounded-xl bg-white border border-[#A7F3D0] text-[#065F46] text-xs font-bold"
                  >
                    Ganti Voucher
                  </button>
                  <button
                    onClick={() => applyVoucher(null)}
                    className="min-h-[38px] px-4 rounded-xl bg-white/70 text-[#7A6355] text-xs font-bold"
                  >
                    Lepas
                  </button>
                </div>
              </div>
            ) : bestVoucher ? (
              <div className="p-4 rounded-2xl bg-[#FDF1EF] border border-[#F3C9C5] flex items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Sparkles className="w-5 h-5 text-[#C83228] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-extrabold text-[#3B2314]">
                      Voucher Paling Hemat: {bestVoucher.voucher.code}
                    </p>
                    <p className="text-[11px] text-[#1E7E4E] font-bold tabular-nums">
                      Langsung potong {formatRp(bestVoucher.saving)}!
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => applyVoucher(bestVoucher.voucher)}
                  className="min-h-[40px] px-3.5 rounded-xl bg-[#C83228] text-white text-xs font-bold shrink-0"
                >
                  Pasang Ulang
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setCheckoutOpen(false)
                  setActiveTab('promo')
                }}
                className="w-full p-3.5 rounded-2xl bg-white border border-[#EAE0D5] flex items-center justify-between text-xs font-bold"
              >
                <span className="text-[#3B2314]">Pilih Voucher Promo</span>
                <span className="text-[#C83228]">Lihat Semua</span>
              </button>
            )}

            {/* Items */}
            <section className="divide-y divide-[#F3ECE3] bg-white border border-[#EAE0D5] rounded-2xl px-4">
              {cart.map((item) => (
                <div key={item.key} className="py-3.5 flex items-start gap-3">
                  <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-[#3B2314]">{item.name}</p>
                    <p className="text-[11px] text-[#7A6355] mt-0.5">{item.summary}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-extrabold text-xs text-[#C83228] tabular-nums">
                        {formatRp(item.unitPrice * item.qty)}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateCartQty(item.key, -1)}
                          className="w-8 h-8 rounded-lg bg-[#FDF9F5] border border-[#EAE0D5] flex items-center justify-center"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold tabular-nums">{item.qty}</span>
                        <button
                          onClick={() => updateCartQty(item.key, 1)}
                          className="w-8 h-8 rounded-lg bg-[#FDF9F5] border border-[#EAE0D5] flex items-center justify-center"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => removeCartItem(item.key)}
                          className="w-8 h-8 rounded-lg text-[#9C8576] hover:text-[#B91C1C] flex items-center justify-center"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </section>

            {/* Pastry Add-on */}
            {!hasPastry && pastryList.length > 0 && (
              <section className="space-y-2">
                <p className="text-xs font-extrabold text-[#3B2314]">Tambahkan Pastry Teman Kopi</p>
                <div className="grid grid-cols-2 gap-2">
                  {pastryList.map((p) => (
                    <button
                      key={p.id}
                      onClick={() =>
                        addToCart({
                          key: `${p.id}-Dipanggang hangat`,
                          menuId: p.id,
                          name: p.name,
                          image: p.image,
                          summary: 'Dipanggang hangat',
                          unitPrice: p.price,
                          qty: 1,
                        })
                      }
                      className="p-3 rounded-2xl bg-white border border-[#EAE0D5] flex items-center justify-between gap-2 text-left"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#3B2314] truncate">{p.name}</p>
                        <p className="text-[11px] font-bold text-[#C83228] tabular-nums">{formatRp(p.price)}</p>
                      </div>
                      <Plus className="w-4 h-4 text-[#3B2314] shrink-0" />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Payment */}
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-extrabold text-[#3B2314]">Pembayaran</h2>
                <span className="text-[10px] font-semibold text-[#1E7E4E] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Terenkripsi
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {PAYMENTS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id)}
                    className={`min-h-[48px] p-3 rounded-2xl border-2 text-left bg-white ${
                      paymentMethod === m.id ? 'border-[#3B2314]' : 'border-[#EAE0D5]'
                    }`}
                  >
                    <p className="text-xs font-bold text-[#3B2314]">{m.label}</p>
                    <p className="text-[10px] text-[#7A6355]">{m.sub}</p>
                  </button>
                ))}
              </div>
            </section>

            {paymentError && (
              <div className="p-3.5 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs space-y-2">
                <p className="font-bold">Pembayaran tertunda. Keranjangmu tetap aman.</p>
                <button
                  onClick={handlePay}
                  className="w-full min-h-[40px] rounded-xl bg-[#991B1B] text-white font-bold flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Coba Lagi
                </button>
              </div>
            )}

            {/* Summary */}
            <section className="p-4 rounded-2xl bg-white border border-[#EAE0D5] space-y-1.5 text-xs">
              <div className="flex justify-between text-[#7A6355]">
                <span>Subtotal</span>
                <span className="tabular-nums font-semibold text-[#3B2314]">{formatRp(subtotal)}</span>
              </div>
              {deliveryFee > 0 && (
                <div className="flex justify-between text-[#7A6355]">
                  <span>Ongkir Delivery</span>
                  <span className="tabular-nums font-semibold text-[#3B2314]">{formatRp(deliveryFee)}</span>
                </div>
              )}
              {discount > 0 && (
                <div className="flex justify-between text-[#1E7E4E] font-bold">
                  <span>Diskon ({appliedVoucher?.code})</span>
                  <span className="tabular-nums">-{formatRp(discount)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-[#EAE0D5] flex justify-between text-sm font-extrabold text-[#3B2314]">
                <span>Total</span>
                <span className="tabular-nums text-[#C83228]">{formatRp(grandTotal)}</span>
              </div>
            </section>
          </>
        )}
      </div>

      {cart.length > 0 && (
        <div className="shrink-0 p-4 bg-white border-t border-[#EAE0D5]">
          <button
            disabled={isPaying}
            onClick={handlePay}
            className="w-full min-h-[52px] px-5 rounded-2xl bg-[#C83228] hover:bg-[#A92820] text-white font-extrabold text-sm flex items-center justify-between disabled:opacity-70"
          >
            <span>{isPaying ? 'Memproses...' : 'Bayar & Pesan Sekarang'}</span>
            <span className="tabular-nums">{formatRp(grandTotal)}</span>
          </button>
        </div>
      )}
    </div>
  )
}
