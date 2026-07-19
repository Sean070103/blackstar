'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  Layers,
  Lightbulb,
  Quote,
  Sparkles,
  Speaker,
  Trophy,
  Building2,
  Menu,
  X,
} from 'lucide-react'

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.174 2.097 15.943 2 14.643 2 11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}

const navLinks = [
  { href: '#home', label: 'HOME' },
  { href: '#about', label: 'ABOUT' },
  { href: '#services', label: 'SERVICES' },
  { href: '#portfolio', label: 'PORTFOLIO' },
  { href: '#testimonials', label: 'OUR CLIENTS' },
  { href: '#contact', label: 'COMMUNITY' },
]

const services = [
  {
    icon: Layers,
    title: 'Stage Design & Staging',
    description:
      'Custom stage builds and layouts engineered for flow, sightlines, and unforgettable entrances.',
  },
  {
    icon: Lightbulb,
    title: 'Lighting Design',
    description:
      'Atmospheric and theatrical lighting programmed to elevate every cue, look, and moment.',
  },
  {
    icon: Speaker,
    title: 'Sound & AV Production',
    description:
      'Crystal-clear audio, LED walls, and seamless AV integration for live and hybrid shows.',
  },
  {
    icon: Sparkles,
    title: 'Event Styling & Decor',
    description:
      'Concept-to-install styling that turns venues into immersive brand and story environments.',
  },
  {
    icon: Trophy,
    title: 'Pageant & Competition Productions',
    description:
      'Full production direction for pageants and competitions — from runway to crowning.',
  },
  {
    icon: Building2,
    title: 'Corporate Event Production',
    description:
      'Polished conferences, launches, and galas delivered with precision and professionalism.',
  },
]

const portfolioItems = [
  {
    src: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
    alt: 'Concert stage with dramatic purple lighting',
    className: 'md:row-span-2 min-h-[420px] md:min-h-full',
  },
  {
    src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
    alt: 'Event stage with blue and magenta lights',
    className: 'min-h-[200px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
    alt: 'Live performance with colorful stage lights',
    className: 'min-h-[200px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80',
    alt: 'Crowd facing illuminated concert stage',
    className: 'min-h-[200px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1459749411175-04bf52927748?w=800&q=80',
    alt: 'Festival stage at night',
    className: 'min-h-[200px]',
  },
]

const testimonials = [
  {
    quote:
      'Black Star transformed our pageant finals into a world-class production. Every cue was flawless — lighting, sound, and stage direction.',
    name: 'Maria Santos',
    title: 'Pageant Director, Miss Regional PH',
  },
  {
    quote:
      'From concept to curtain call, their team delivered precision. Our corporate gala felt elevated without losing the brand story.',
    name: 'James Rivera',
    title: 'Events Lead, Apex Holdings',
  },
  {
    quote:
      'Professional, creative, and relentlessly detail-oriented. They made a complex multi-day competition feel effortless.',
    name: 'Angela Cruz',
    title: 'Organizer, National Talent Series',
  },
]

const portfolioFilters = ['ALL', 'PAGEANTS', 'CORPORATE'] as const

export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState<(typeof portfolioFilters)[number]>('ALL')
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setFormData({ fullName: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || menuOpen ? 'bg-black/95 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#home" className="font-serif text-xl tracking-[0.08em] text-white md:text-2xl">
            BLACK STAR
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium tracking-[0.2em] text-white/80 transition hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/booking"
              className="hidden border border-white/80 px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-white transition hover:bg-white hover:text-black sm:inline-block"
            >
              BOOK A CONSULTATION
            </Link>
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 text-white lg:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/10 bg-black px-6 py-6 lg:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm tracking-[0.2em] text-white/90"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/booking"
                className="mt-2 border border-white px-5 py-3 text-center text-[11px] tracking-[0.18em]"
                onClick={() => setMenuOpen(false)}
              >
                BOOK A CONSULTATION
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
        <div className="absolute inset-0">
          <img
            src="/images/hero-stage.png"
            alt="Empty event stage with professional spotlights"
            className="h-full w-full object-cover animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <p className="animate-fade-up text-[11px] font-medium tracking-[0.28em] text-gold">
            BLACK STAR EVENTS & PRODUCTION
          </p>
          <h1 className="animate-fade-up delay-100 mt-4 max-w-2xl font-serif text-[2.75rem] leading-[1.05] text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            Black Star
            <br />
            Events &
            <br />
            Production
          </h1>
          <p className="animate-fade-up delay-200 mt-5 text-base font-light tracking-wide text-white/90 sm:text-xl">
            Where Vision Meets Precision
          </p>
          <p className="animate-fade-up delay-300 mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-[15px]">
            End-to-end staging, lighting, and technical production for pageants, corporate events,
            and live experiences that demand excellence.
          </p>
          <Link
            href="/booking"
            className="animate-fade-up delay-400 mt-8 inline-block bg-white px-8 py-3.5 text-[12px] font-semibold tracking-[0.18em] text-black transition hover:bg-gold hover:text-black"
          >
            BOOK A CONSULTATION
          </Link>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-white/10 px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20 lg:items-center">
          <div className="relative aspect-[3/4] overflow-hidden bg-[#111]">
            <img
              src="/images/about-hall.png"
              alt="Darkened event hall with arched windows"
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] text-gold">ABOUT US</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-white sm:text-5xl">
              Precision Behind Every Production
            </h2>
            <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-white/65">
              <p>
                Black Star Events & Production is a full-service production house built for moments
                that matter. We design and execute stages, lighting, and technical systems with
                obsessive attention to detail.
              </p>
              <p>
                From intimate galas to nationally televised pageants, our team blends creative
                vision with technical rigor — so every cue lands, every look reads, and every guest
                feels the story.
              </p>
              <p>
                Based in the Philippines and trusted by organizers nationwide, we bring clarity,
                calm, and craft to complex live productions.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-10">
              {[
                { value: '120+', label: 'Events Produced' },
                { value: '8+', label: 'Years of Experience' },
                { value: '15+', label: 'Project Types' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-3xl text-gold sm:text-4xl">{stat.value}</div>
                  <div className="mt-2 text-[11px] leading-snug tracking-wide text-white/55">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-t border-white/10 px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <h2 className="font-serif text-4xl text-white sm:text-5xl">What We Do</h2>
            <p className="max-w-xs text-[12px] leading-relaxed tracking-wide text-white/50 md:text-right">
              Serving Metro Manila, Cavite, Laguna, and key venues across the Philippines.
            </p>
          </div>

          <div className="grid border-t border-l border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group border-b border-r border-white/10 p-8 transition hover:bg-white/[0.03] sm:p-10"
              >
                <service.icon className="size-7 text-gold stroke-[1.25]" />
                <h3 className="mt-6 text-base font-semibold tracking-wide text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="border-t border-white/10 px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-medium tracking-[0.28em] text-gold">PORTFOLIO</p>
          <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">Selected Work</h2>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] tracking-[0.22em] text-white/50">
            {portfolioFilters.map((filter, i) => (
              <span key={filter} className="flex items-center gap-3">
                {i > 0 && <span className="text-white/25">•</span>}
                <button
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`transition ${
                    activeFilter === filter ? 'text-white' : 'hover:text-white/80'
                  }`}
                >
                  {filter}
                </button>
              </span>
            ))}
          </div>

          <div className="mt-12 grid gap-3 md:grid-cols-3 md:grid-rows-2 md:gap-4 md:h-[640px]">
            {portfolioItems.map((item) => (
              <div
                key={item.src}
                className={`relative overflow-hidden bg-[#111] ${item.className}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/20 transition group-hover:bg-black/10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="border-t border-white/10 px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-medium tracking-[0.28em] text-gold">TESTIMONIALS</p>
          <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">What Our Clients Say</h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
            {testimonials.map((t) => (
              <blockquote key={t.name} className="flex flex-col border border-white/10 bg-[#0a0a0a] p-8">
                <Quote className="size-8 text-gold/80 stroke-[1.25]" />
                <p className="mt-6 flex-1 text-[15px] leading-relaxed text-white/70">{t.quote}</p>
                <footer className="mt-8 border-t border-white/10 pt-6">
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="mt-1 text-xs tracking-wide text-white/45">{t.title}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Secondary CTA */}
      <section className="border-t border-white/10 px-6 py-28 text-center lg:py-36">
        <p className="text-[11px] font-medium tracking-[0.28em] text-gold">CONNECT WITH US NOW</p>
        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl text-white sm:text-5xl lg:text-6xl">
          Let&apos;s Bring Your Vision to Life
        </h2>
        <Link
          href="/booking"
          className="mt-10 inline-block border border-white px-8 py-4 text-[12px] font-medium tracking-[0.18em] text-white transition hover:bg-white hover:text-black"
        >
          BOOK A CONSULTATION
        </Link>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-white/10 px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] text-gold">CONTACT</p>
            <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">Get in Touch</h2>

            <form onSubmit={handleSubmit} className="mt-12 space-y-8">
              {[
                { name: 'fullName', label: 'Full Name', type: 'text' },
                { name: 'email', label: 'Email Address', type: 'email' },
                { name: 'subject', label: 'Subject', type: 'text' },
              ].map((field) => (
                <label key={field.name} className="block">
                  <span className="sr-only">{field.label}</span>
                  <input
                    required
                    type={field.type}
                    name={field.name}
                    placeholder={field.label}
                    value={formData[field.name as keyof typeof formData]}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    className="w-full border-0 border-b border-white/30 bg-transparent py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-gold"
                  />
                </label>
              ))}
              <label className="block">
                <span className="sr-only">Message</span>
                <textarea
                  required
                  name="message"
                  rows={4}
                  placeholder="Message"
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  className="w-full resize-none border-0 border-b border-white/30 bg-transparent py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-gold"
                />
              </label>
              <button
                type="submit"
                className="border border-white bg-black px-8 py-3.5 text-[12px] font-medium tracking-[0.18em] text-white transition hover:bg-white hover:text-black"
              >
                {sent ? 'MESSAGE SENT' : 'SEND MESSAGE'}
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-center space-y-10 lg:pt-16">
            <div>
              <p className="text-[11px] tracking-[0.2em] text-white/40">EMAIL</p>
              <a
                href="mailto:hello@blackstarevents.ph"
                className="mt-2 block text-lg text-white transition hover:text-gold"
              >
                hello@blackstarevents.ph
              </a>
            </div>

            <div>
              <p className="text-[11px] tracking-[0.2em] text-white/40">FOLLOW US</p>
              <div className="mt-3 flex flex-col gap-2">
                <a href="#" className="inline-flex items-center gap-3 text-white/80 transition hover:text-gold">
                  <FacebookIcon className="size-4" /> Facebook
                </a>
                <a href="#" className="inline-flex items-center gap-3 text-white/80 transition hover:text-gold">
                  <InstagramIcon className="size-4" /> Instagram
                </a>
              </div>
            </div>

            <div>
              <p className="text-[11px] tracking-[0.2em] text-white/40">SERVICE AREAS</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-white/65">
                <li>Metro Manila</li>
                <li>Cavite & Laguna</li>
                <li>Key venues across Luzon</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-10 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-serif text-lg tracking-[0.08em]">BLACK STAR</div>
            <div className="mt-1 text-[11px] tracking-wide text-white/45">
              Events & Production
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[10px] tracking-[0.18em] text-white/55 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a href="#" aria-label="Facebook" className="text-white/55 transition hover:text-gold">
              <FacebookIcon className="size-4" />
            </a>
            <a href="#" aria-label="Instagram" className="text-white/55 transition hover:text-gold">
              <InstagramIcon className="size-4" />
            </a>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-7xl text-center text-[11px] tracking-wide text-white/35">
          © {new Date().getFullYear()} Black Star Events & Production. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
