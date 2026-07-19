'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, Check, Calendar, MapPin, Users } from 'lucide-react'

const steps = [
  { id: 1, label: 'Event' },
  { id: 2, label: 'Details' },
  { id: 3, label: 'Contact' },
]

const eventTypes = [
  'Pageant / Competition',
  'Corporate Event / Gala',
  'Product Launch',
  'Concert / Live Show',
  'Wedding / Private Event',
  'Other',
]

const servicesNeeded = [
  'Stage Design & Staging',
  'Lighting Design',
  'Sound & AV',
  'Event Styling & Decor',
  'Full Production',
]

const guestRanges = ['Under 100', '100 – 250', '250 – 500', '500 – 1,000', '1,000+']

const budgetRanges = [
  '₱50K – ₱150K',
  '₱150K – ₱300K',
  '₱300K – ₱500K',
  '₱500K – ₱1M',
  '₱1M+',
]

const inputClass =
  'w-full border-0 border-b border-white/25 bg-transparent py-3.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-gold'

const labelClass = 'mb-2 block text-[11px] font-medium tracking-[0.22em] text-white/45'

export default function BookingPage() {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    eventType: '',
    eventDate: '',
    venue: '',
    vision: '',
    guests: '',
    budget: '',
    services: [] as string[],
    fullName: '',
    email: '',
    phone: '',
    organization: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const toggleService = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }))
  }

  const canContinue = () => {
    if (step === 1) return Boolean(formData.eventType && formData.eventDate)
    if (step === 2) return Boolean(formData.guests && formData.budget)
    return Boolean(formData.fullName && formData.email && formData.phone)
  }

  const nextStep = () => {
    if (step < 3 && canContinue()) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!canContinue()) return
    setSubmitted(true)
  }

  const resetDemo = () => {
    setSubmitted(false)
    setStep(1)
    setFormData({
      eventType: '',
      eventDate: '',
      venue: '',
      vision: '',
      guests: '',
      budget: '',
      services: [],
      fullName: '',
      email: '',
      phone: '',
      organization: '',
    })
  }

  if (submitted) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <img
            src="/images/hero-stage.png"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80" />
        </div>

        <div className="relative z-10 w-full max-w-lg text-center">
          <div className="mx-auto mb-8 flex size-16 items-center justify-center border border-gold text-gold">
            <Check className="size-7 stroke-[1.5]" />
          </div>
          <p className="text-[11px] font-medium tracking-[0.28em] text-gold">CONSULTATION REQUESTED</p>
          <h1 className="mt-4 font-serif text-4xl text-white sm:text-5xl">We&apos;ll Be In Touch</h1>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/60">
            Thank you, {formData.fullName || 'there'}. This is a client preview mockup — no data was
            sent. In production, our team would review your brief and respond within 48 hours.
          </p>

          <div className="mx-auto mt-10 max-w-sm border border-white/10 bg-white/[0.03] p-6 text-left text-sm">
            <div className="flex items-center gap-3 text-white/70">
              <Calendar className="size-4 text-gold" />
              <span>{formData.eventDate || 'Date TBD'}</span>
            </div>
            <div className="mt-3 flex items-center gap-3 text-white/70">
              <MapPin className="size-4 text-gold" />
              <span>{formData.venue || formData.eventType || 'Event type TBD'}</span>
            </div>
            <div className="mt-3 flex items-center gap-3 text-white/70">
              <Users className="size-4 text-gold" />
              <span>{formData.guests || 'Guest count TBD'}</span>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={resetDemo}
              className="border border-white px-7 py-3.5 text-[11px] font-medium tracking-[0.18em] text-white transition hover:bg-white hover:text-black"
            >
              TRY AGAIN
            </button>
            <Link
              href="/"
              className="bg-white px-7 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-black transition hover:bg-gold"
            >
              BACK HOME
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Demo banner */}
      <div className="border-b border-gold/30 bg-gold/10 px-6 py-2.5 text-center text-[11px] tracking-[0.18em] text-gold">
        CLIENT PREVIEW — BOOKING MOCKUP (NO DATA IS SAVED)
      </div>

      <header className="border-b border-white/10 px-6 py-5 lg:px-10">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-white/60 transition hover:text-white"
          >
            <ArrowLeft className="size-4" strokeWidth={1.5} />
            BACK
          </Link>
          <Link href="/" className="font-serif text-lg tracking-[0.08em] text-white">
            BLACK STAR
          </Link>
          <span className="text-[11px] tracking-[0.18em] text-white/45">
            STEP {step} / 3
          </span>
        </div>
      </header>

      {/* Progress */}
      <div className="border-b border-white/10 px-6 py-6 lg:px-10">
        <div className="mx-auto flex max-w-5xl items-center gap-3">
          {steps.map((s, i) => (
            <div key={s.id} className="flex flex-1 items-center gap-3">
              <div className="flex flex-1 flex-col gap-2">
                <div
                  className={`h-px w-full transition ${
                    step >= s.id ? 'bg-gold' : 'bg-white/15'
                  }`}
                />
                <span
                  className={`text-[10px] tracking-[0.2em] ${
                    step >= s.id ? 'text-gold' : 'text-white/35'
                  }`}
                >
                  {String(s.id).padStart(2, '0')} {s.label.toUpperCase()}
                </span>
              </div>
              {i < steps.length - 1 && <span className="hidden" />}
            </div>
          ))}
        </div>
      </div>

      <main className="px-6 py-14 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.28em] text-gold">BOOK A CONSULTATION</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-white sm:text-5xl">
            {step === 1 && 'Tell Us About Your Event'}
            {step === 2 && 'Production Details'}
            {step === 3 && 'How Do We Reach You?'}
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/55">
            {step === 1 &&
              'Share the essentials so we can shape the right production approach for your vision.'}
            {step === 2 &&
              'Help us size the crew, gear, and creative scope to your guest count and budget.'}
            {step === 3 &&
              'Leave your details and we\'ll schedule a consultation to walk through next steps.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-12 space-y-10">
            {step === 1 && (
              <div className="space-y-8">
                <div>
                  <label className={labelClass} htmlFor="eventType">
                    EVENT TYPE *
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                    className={`${inputClass} cursor-pointer appearance-none`}
                  >
                    <option value="" className="bg-black">
                      Select event type
                    </option>
                    {eventTypes.map((type) => (
                      <option key={type} value={type} className="bg-black">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass} htmlFor="eventDate">
                    EVENT DATE *
                  </label>
                  <input
                    id="eventDate"
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    required
                    className={`${inputClass} [color-scheme:dark]`}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="venue">
                    VENUE / CITY
                  </label>
                  <input
                    id="venue"
                    type="text"
                    name="venue"
                    value={formData.venue}
                    onChange={handleChange}
                    placeholder="e.g. Manila Hotel, Makati"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="vision">
                    BRIEF / VISION
                  </label>
                  <textarea
                    id="vision"
                    name="vision"
                    rows={4}
                    value={formData.vision}
                    onChange={handleChange}
                    placeholder="Describe the look, scale, and goals of your production."
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <div>
                  <label className={labelClass} htmlFor="guests">
                    EXPECTED GUESTS *
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    className={`${inputClass} cursor-pointer appearance-none`}
                  >
                    <option value="" className="bg-black">
                      Select range
                    </option>
                    {guestRanges.map((range) => (
                      <option key={range} value={range} className="bg-black">
                        {range}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass} htmlFor="budget">
                    PRODUCTION BUDGET *
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    required
                    className={`${inputClass} cursor-pointer appearance-none`}
                  >
                    <option value="" className="bg-black">
                      Select budget
                    </option>
                    {budgetRanges.map((range) => (
                      <option key={range} value={range} className="bg-black">
                        {range}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <p className={labelClass}>SERVICES NEEDED</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {servicesNeeded.map((service) => {
                      const active = formData.services.includes(service)
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`border px-4 py-2.5 text-[11px] tracking-[0.12em] transition ${
                            active
                              ? 'border-gold bg-gold/15 text-gold'
                              : 'border-white/20 text-white/60 hover:border-white/40 hover:text-white'
                          }`}
                        >
                          {service}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <p className="border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-white/50">
                  Budget guides creative direction and technical scope. We&apos;ll tailor a proposal
                  that fits your constraints without compromising the experience.
                </p>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <div>
                  <label className={labelClass} htmlFor="fullName">
                    FULL NAME *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="organization">
                    ORGANIZATION
                  </label>
                  <input
                    id="organization"
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    placeholder="Company or organizer"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="email">
                    EMAIL *
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@email.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="phone">
                    PHONE *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+63 9XX XXX XXXX"
                    className={inputClass}
                  />
                </div>

                <p className="text-xs leading-relaxed text-white/40">
                  Demo only — submissions stay in this browser session and are not emailed or stored.
                </p>
              </div>
            )}

            <div className="flex items-center gap-4 border-t border-white/10 pt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="border border-white/40 px-7 py-3.5 text-[11px] font-medium tracking-[0.18em] text-white transition hover:border-white hover:bg-white hover:text-black"
                >
                  BACK
                </button>
              )}
              {step < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!canContinue()}
                  className="ml-auto bg-white px-7 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-black transition hover:bg-gold disabled:cursor-not-allowed disabled:opacity-35"
                >
                  CONTINUE
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!canContinue()}
                  className="ml-auto bg-white px-7 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-black transition hover:bg-gold disabled:cursor-not-allowed disabled:opacity-35"
                >
                  SUBMIT REQUEST
                </button>
              )}
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
