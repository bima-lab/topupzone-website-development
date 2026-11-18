'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, Info, ShieldAlert } from 'lucide-react'
import { formatRupiah, getGame, getPayment, paymentMethods, type Product } from '@/lib/data'
import { FormStep } from '@/components/game/form-step'
import { DemoBadge } from '@/components/demo-badge'
import { cn } from '@/lib/utils'

type Errors = Partial<Record<'uid' | 'zone' | 'product' | 'payment', string>>

const inputClass =
  'h-12 w-full rounded-xl border bg-background px-4 text-base placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/40'

export function TopUpForm({ slug, products }: { slug: string; products: Product[] }) {
  const router = useRouter()
  const game = getGame(slug)!
  const [uid, setUid] = useState('')
  const [zone, setZone] = useState('')
  const [productId, setProductId] = useState('')
  const [paymentId, setPaymentId] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)

  const product = products.find((item) => item.id === productId)
  const payment = paymentId ? getPayment(paymentId) : undefined
  const total = product ? product.price + (payment?.fee ?? 0) : 0

  function validate(): Errors {
    const next: Errors = {}
    if (!uid.trim()) next.uid = `${game.idLabel} wajib diisi.`
    else if (!game.idPattern.test(uid.trim())) next.uid = game.idError
    if (game.zone) {
      const z = zone.trim()
      if (!z) next.zone = `${game.zone.label} wajib diisi.`
      else if (game.zone.pattern && !game.zone.pattern.test(z)) next.zone = game.zone.error
    }
    if (!product) next.product = 'Pilih nominal top up terlebih dahulu.'
    if (!payment) next.payment = 'Pilih metode pembayaran.'
    return next
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`field-${firstError}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setSubmitting(true)
    const params = new URLSearchParams({ game: game.slug, item: productId, uid: uid.trim(), pay: paymentId })
    if (game.zone) params.set('zone', zone.trim())
    router.push(`/checkout?${params.toString()}`)
  }

  function clearError(key: keyof Errors) {
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 pb-28 md:pb-0">
      <FormStep step={1} title="Masukkan Data Akun">
        <div className={cn('grid gap-3', game.zone && 'grid-cols-[1fr_minmax(0,0.6fr)]')}>
          <div id="field-uid">
            <label htmlFor="uid" className="mb-1.5 block text-sm font-medium">
              {game.idLabel}
            </label>
            <input
              id="uid"
              value={uid}
              onChange={(e) => {
                setUid(e.target.value)
                clearError('uid')
              }}
              placeholder={game.idPlaceholder}
              inputMode={game.idPattern.source.startsWith('^\\d') ? 'numeric' : 'text'}
              autoComplete="off"
              aria-invalid={Boolean(errors.uid)}
              aria-describedby={errors.uid ? 'uid-error' : 'uid-hint'}
              className={cn(inputClass, errors.uid ? 'border-destructive' : 'border-input focus:border-primary')}
            />
          </div>
          {game.zone && (
            <div id="field-zone">
              <label htmlFor="zone" className="mb-1.5 block text-sm font-medium">
                {game.zone.label}
              </label>
              {game.zone.options ? (
                <select
                  id="zone"
                  value={zone}
                  onChange={(e) => {
                    setZone(e.target.value)
                    clearError('zone')
                  }}
                  aria-invalid={Boolean(errors.zone)}
                  aria-describedby={errors.zone ? 'zone-error' : undefined}
                  className={cn(
                    inputClass,
                    'appearance-none',
                    errors.zone ? 'border-destructive' : 'border-input focus:border-primary',
                  )}
                >
                  <option value="">Pilih</option>
                  {game.zone.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id="zone"
                  value={zone}
                  onChange={(e) => {
                    setZone(e.target.value)
                    clearError('zone')
                  }}
                  placeholder={game.zone.placeholder}
                  inputMode="numeric"
                  autoComplete="off"
                  aria-invalid={Boolean(errors.zone)}
                  aria-describedby={errors.zone ? 'zone-error' : undefined}
                  className={cn(inputClass, errors.zone ? 'border-destructive' : 'border-input focus:border-primary')}
                />
              )}
            </div>
          )}
        </div>
        {errors.uid && (
          <p id="uid-error" className="mt-2 text-sm text-destructive">
            {errors.uid}
          </p>
        )}
        {errors.zone && (
          <p id="zone-error" className="mt-2 text-sm text-destructive">
            {errors.zone}
          </p>
        )}
        <p id="uid-hint" className="mt-3 flex gap-2 text-xs leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {game.idHint}
        </p>
        <p className="mt-3 flex gap-2 rounded-lg bg-success/10 p-2.5 text-xs leading-relaxed text-success">
          <ShieldAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          Kami tidak pernah meminta password atau kode OTP akun game. Jangan berikan kepada siapa pun.
        </p>
      </FormStep>

      <FormStep step={2} title={`Pilih Nominal ${game.currency}`}>
        <fieldset id="field-product" aria-describedby={errors.product ? 'product-error' : undefined}>
          <legend className="sr-only">Nominal top up</legend>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {products.map((item) => {
              const selected = item.id === productId
              return (
                <label
                  key={item.id}
                  className={cn(
                    'relative flex min-h-20 cursor-pointer flex-col justify-between gap-1 rounded-xl border bg-background p-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/50',
                    selected ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/40',
                  )}
                >
                  <input
                    type="radio"
                    name="product"
                    value={item.id}
                    checked={selected}
                    onChange={() => {
                      setProductId(item.id)
                      clearError('product')
                    }}
                    className="sr-only"
                  />
                  {item.popular && (
                    <span className="bg-brand-gradient absolute -top-2 right-2 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white">
                      Populer
                    </span>
                  )}
                  <span className="text-sm font-semibold leading-snug">{item.label}</span>
                  {item.bonus && <span className="text-[11px] text-accent">{item.bonus}</span>}
                  <span className={cn('text-sm font-bold', selected ? 'text-primary' : 'text-foreground/90')}>
                    {formatRupiah(item.price)}
                  </span>
                  {selected && (
                    <Check className="absolute bottom-3 right-3 size-4 text-primary" aria-hidden="true" />
                  )}
                </label>
              )
            })}
          </div>
          {errors.product && (
            <p id="product-error" className="mt-2 text-sm text-destructive">
              {errors.product}
            </p>
          )}
        </fieldset>
      </FormStep>

      <FormStep step={3} title="Pilih Pembayaran" badge={<DemoBadge />}>
        <fieldset id="field-payment" aria-describedby={errors.payment ? 'payment-error' : undefined}>
          <legend className="sr-only">Metode pembayaran</legend>
          <div className="flex flex-col gap-2">
            {paymentMethods.map((method) => {
              const selected = method.id === paymentId
              return (
                <label
                  key={method.id}
                  className={cn(
                    'flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-xl border bg-background px-4 py-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/50',
                    selected ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/40',
                  )}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={selected}
                    onChange={() => {
                      setPaymentId(method.id)
                      clearError('payment')
                    }}
                    className="sr-only"
                  />
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        'flex size-5 items-center justify-center rounded-full border-2',
                        selected ? 'border-primary' : 'border-muted-foreground/40',
                      )}
                      aria-hidden="true"
                    >
                      {selected && <span className="size-2.5 rounded-full bg-primary" />}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{method.name}</span>
                      <span className="block text-xs text-muted-foreground">{method.group}</span>
                    </span>
                  </span>
                  <span className="text-right text-xs text-muted-foreground">
                    {product ? (
                      <span className="block text-sm font-semibold text-foreground">
                        {formatRupiah(product.price + method.fee)}
                      </span>
                    ) : null}
                    {method.fee === 0 ? 'Tanpa biaya' : `Biaya ${formatRupiah(method.fee)}`}
                  </span>
                </label>
              )
            })}
          </div>
          {errors.payment && (
            <p id="payment-error" className="mt-2 text-sm text-destructive">
              {errors.payment}
            </p>
          )}
        </fieldset>
      </FormStep>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-background/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:static md:rounded-2xl md:border md:bg-card md:p-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Total bayar</p>
            <p className="truncate font-heading text-lg font-bold" aria-live="polite">
              {product ? formatRupiah(total) : '—'}
            </p>
            {product && <p className="truncate text-xs text-muted-foreground">{product.label}</p>}
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="bg-brand-gradient h-12 shrink-0 rounded-xl px-6 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {submitting ? 'Memproses...' : 'Lanjut Checkout'}
          </button>
        </div>
      </div>
    </form>
  )
}
