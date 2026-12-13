import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Building2, MapPin, User } from 'lucide-react'
import { useState } from 'react'
import { BUY_CATEGORIES } from '../data/rates'
import { whatsappUrl } from '../utils/whatsapp'
import { useBag } from '../context/BagContext'
import { AnimatedSection } from './AnimatedSection'

const WEIGHT_OPTIONS = ['Under 10 kg', '10–25 kg', '25–50 kg', '50–100 kg', '100 kg+', 'Not sure']

const PAYMENT = ['Cash', 'JazzCash', 'Easypaisa', 'Bank transfer']

const steps = ['Items', 'Where and when', 'Your details']

export default function BookingForm() {
  const [step, setStep] = useState(0)
  const { items } = useBag()
  const [selectedItems, setSelectedItems] = useState([])
  const [weight, setWeight] = useState('')
  const [address, setAddress] = useState('')
  const [slot, setSlot] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [payment, setPayment] = useState('Cash')

  const itemIds = new Set([...items.map((i) => i.id), ...selectedItems])

  function toggleLocal(id) {
    setSelectedItems((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  function buildMessage() {
    const labels = BUY_CATEGORIES.filter((c) => itemIds.has(c.id)).map((c) => c.title)
    const lines = [
      'Assalam o Alaikum! I want to book a Kabaarwala pickup.',
      '',
      `Items: ${labels.join(', ') || '—'}`,
      `Approx. weight: ${weight || '—'}`,
      `Address: ${address || '—'}`,
      `Preferred slot: ${slot || '—'}`,
      `Name: ${name || '—'}`,
      `Phone: ${phone || '—'}`,
      `Payment: ${payment}`,
    ]
    return lines.join('\n')
  }

  function submit() {
    window.open(whatsappUrl(buildMessage(), 'booking_form'), '_blank', 'noopener,noreferrer')
  }

  return (
    <AnimatedSection className="py-20 sm:py-28" id="book">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-kabaar-600 text-sm font-semibold uppercase tracking-wider">Book your free pickup</p>
            <h2 className="font-display mt-3 text-3xl font-bold text-kabaar-950">Goes straight to our WhatsApp</h2>
            <p className="mt-3 text-kabaar-800/70">We&apos;ll confirm your time slot.</p>
            <ul className="mt-8 space-y-3 text-sm text-kabaar-800/80">
              {['No minimum charges, pickup is free', 'Re-weigh on request, in front of you', 'Receipt sent to your WhatsApp'].map(
                (t) => (
                  <li key={t} className="flex gap-2">
                    <span className="text-kabaar-500">✓</span>
                    {t}
                  </li>
                ),
              )}
            </ul>
            <p className="font-display mt-8 text-sm font-semibold text-kabaar-800">Get paid your way</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {PAYMENT.map((p) => (
                <span key={p} className="rounded-full bg-kabaar-100 px-3 py-1 text-xs font-medium text-kabaar-800">
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-kabaar-200 bg-white p-6 shadow-xl shadow-kabaar-900/5 sm:p-8">
              <div className="mb-8 flex gap-2">
                {steps.map((label, i) => (
                  <div key={label} className="flex flex-1 flex-col items-center gap-2">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                        i <= step ? 'bg-kabaar-700 text-white' : 'bg-kabaar-100 text-kabaar-500'
                      }`}
                    >
                      {i === 0 ? <Building2 size={16} /> : i === 1 ? <MapPin size={16} /> : <User size={16} />}
                    </div>
                    <span className={`text-center text-xs font-medium ${i === step ? 'text-kabaar-800' : 'text-kabaar-500'}`}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key="s0"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                  >
                    <p className="font-semibold text-kabaar-900">What do you have?</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {BUY_CATEGORIES.map((c) => {
                        const on = itemIds.has(c.id)
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => toggleLocal(c.id)}
                            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                              on
                                ? 'border-kabaar-600 bg-kabaar-600 text-white'
                                : 'border-kabaar-200 bg-kabaar-50 text-kabaar-800 hover:border-kabaar-400'
                            }`}
                          >
                            {c.title}
                          </button>
                        )
                      })}
                    </div>
                    <p className="mt-6 font-semibold text-kabaar-900">Approx. weight</p>
                    <motion.select
                      className="mt-2 w-full rounded-xl border border-kabaar-200 bg-kabaar-50 px-4 py-3 text-kabaar-900"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                    >
                      <option value="">Select...</option>
                      {WEIGHT_OPTIONS.map((w) => (
                        <option key={w} value={w}>
                          {w}
                        </option>
                      ))}
                    </motion.select>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key="s1"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="font-semibold text-kabaar-900">Address</label>
                      <input
                        className="mt-2 w-full rounded-xl border border-kabaar-200 bg-kabaar-50 px-4 py-3"
                        placeholder="House / shop / office, sector, city"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-kabaar-900">Preferred time slot</label>
                      <input
                        className="mt-2 w-full rounded-xl border border-kabaar-200 bg-kabaar-50 px-4 py-3"
                        placeholder="e.g. Tomorrow 10am–12pm"
                        value={slot}
                        onChange={(e) => setSlot(e.target.value)}
                      />
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="s2"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="font-semibold text-kabaar-900">Your name</label>
                      <input
                        className="mt-2 w-full rounded-xl border border-kabaar-200 bg-kabaar-50 px-4 py-3"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-kabaar-900">WhatsApp / phone</label>
                      <input
                        className="mt-2 w-full rounded-xl border border-kabaar-200 bg-kabaar-50 px-4 py-3"
                        placeholder="03xx xxxxxxx"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-kabaar-900">Payment method</label>
                      <motion.select
                        className="mt-2 w-full rounded-xl border border-kabaar-200 bg-kabaar-50 px-4 py-3"
                        value={payment}
                        onChange={(e) => setPayment(e.target.value)}
                      >
                        {PAYMENT.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </motion.select>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-8 flex gap-3">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-2 rounded-full border border-kabaar-200 px-5 py-3 font-semibold text-kabaar-800"
                  >
                    <ArrowLeft size={18} />
                    Back
                  </button>
                )}
                {step < 2 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s + 1)}
                    className="ml-auto inline-flex items-center gap-2 rounded-full bg-kabaar-700 px-6 py-3 font-semibold text-white"
                  >
                    Next
                    <ArrowRight size={18} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={submit}
                    className="ml-auto inline-flex items-center gap-2 rounded-full bg-kabaar-700 px-6 py-3 font-semibold text-white shadow-lg shadow-kabaar-700/25"
                  >
                    Send on WhatsApp
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}