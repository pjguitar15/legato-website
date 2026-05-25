'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ImagePlaceholder from '../ui/ImagePlaceholder'

const faqs = [
  {
    q: 'What areas do you cover?',
    a: "We're based in Dasmarinas, Cavite and primarily serve all of Cavite — Imus, General Trias, Trece Martires, Bacoor, and more. We can also cover Metro Manila and nearby South Luzon areas on a case-to-case basis. Additional travel fees may apply outside Cavite.",
  },
  {
    q: 'How do I get a quote for my event?',
    a: "Send us your event date, venue, type, and expected guest count via our Contact page or Facebook page. We'll review your details and send a recommended package with pricing within 24–48 hours.",
  },
  {
    q: 'How far in advance should I book?',
    a: "We recommend booking at least 2–4 weeks before your event to ensure availability, especially for weekends and holidays. However, we do accommodate last-minute bookings depending on schedule.",
  },
  {
    q: 'Do your packages include a crew?',
    a: "Yes. All packages include at least one audio technician on-site for the duration of your event. Larger setups come with additional crew members for lighting and monitoring.",
  },
  {
    q: 'Can I customize a package?',
    a: "Absolutely. Our packages are starting points. If you need to add wireless mics, upgrade lighting, or scale the PA for a bigger venue, we'll build a custom quote that matches your specific needs.",
  },
  {
    q: 'What happens if equipment fails during the event?',
    a: "We always bring backup equipment — spare mics, cables, and key components. Our crew is trained to troubleshoot on the fly so disruptions are minimal. Reliability is non-negotiable for us.",
  },
  {
    q: 'Do you provide a sound check before the event?',
    a: "Yes. We arrive well before your event starts for full setup and sound check. For events with live bands, we coordinate directly with the musicians or band manager to ensure everything is dialed in.",
  },
  {
    q: 'Do you do events with live bands?',
    a: "Yes — that's actually one of our specialties. We offer full backline rental (drums, amps, keyboards) alongside our FOH and monitor systems. We're experienced working with performers and bands of all sizes.",
  },
]

const FaqItem = ({ item, index }: { item: { q: string; a: string }; index: number }) => {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      className='border-b border-white/6 last:border-0'
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
    >
      <button
        onClick={() => setOpen(!open)}
        className='w-full flex items-start justify-between gap-6 py-5 text-left group cursor-pointer'
      >
        <span className={`text-sm font-semibold leading-snug transition-colors duration-300 ${open ? 'text-amber-400' : 'text-white group-hover:text-amber-400'}`}>
          {item.q}
        </span>
        <span className={`flex-shrink-0 w-5 h-5 flex items-center justify-center border rounded-full transition-all duration-300 mt-0.5 ${open ? 'border-amber-400 text-amber-400 rotate-45' : 'border-white/20 text-white/40 group-hover:border-amber-400/50'}`}>
          <svg width='10' height='10' viewBox='0 0 10 10' fill='none' stroke='currentColor' strokeWidth='1.5'>
            <line x1='5' y1='1' x2='5' y2='9' />
            <line x1='1' y1='5' x2='9' y2='5' />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className='overflow-hidden'
          >
            <p className='text-sm text-zinc-400 leading-relaxed pb-5 pr-8'>
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const FaqSection = () => {
  return (
    <section className='w-full bg-zinc-950 py-24 px-6'>
      <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start'>

        {/* Left — heading + image */}
        <motion.div
          className='flex flex-col gap-8 lg:sticky lg:top-32'
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>
              Got Questions?
            </p>
            <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white leading-tight'>
              Frequently<br />Asked
            </h2>
          </div>

          <p className='text-sm text-zinc-500 leading-relaxed max-w-sm'>
            Everything you need to know before booking. If you don&apos;t see your question here, just message us directly.
          </p>

          {/* Image block */}
          <div className='relative overflow-hidden aspect-[4/3]'>
            <img
              src='/who-we-are/who-we-are-4.jpg'
              alt='Legato team at work'
              className='w-full h-full object-cover'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent' />
            <div className='absolute bottom-4 left-4 right-4'>
              <p className='text-xs uppercase tracking-widest text-amber-400 font-semibold'>On-site crew</p>
              <p className='text-white text-sm font-semibold mt-0.5'>Professional from setup to pack-down</p>
            </div>
            {/* Amber corner */}
            <div className='absolute top-0 right-0 w-10 h-0.5 bg-amber-400' />
            <div className='absolute top-0 right-0 w-0.5 h-10 bg-amber-400' />
          </div>

          {/* Placeholder for second image */}
          <ImagePlaceholder
            label='Team photo / event setup'
            className='aspect-[4/3] hidden lg:flex'
          />
        </motion.div>

        {/* Right — FAQ list */}
        <motion.div
          className='flex flex-col'
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {faqs.map((item, i) => (
            <FaqItem key={i} item={item} index={i} />
          ))}

          {/* Still have questions CTA */}
          <motion.div
            className='mt-10 p-6 bg-zinc-900 border border-white/6 flex flex-col sm:flex-row sm:items-center justify-between gap-4'
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div>
              <p className='text-sm font-semibold text-white'>Still have questions?</p>
              <p className='text-xs text-zinc-500 mt-1'>Message us — we reply fast.</p>
            </div>
            <a
              href='/contact'
              className='flex-shrink-0 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-xs uppercase tracking-widest hover:from-amber-400 hover:to-orange-400 transition-all duration-300 text-center'
            >
              Contact Us
            </a>
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}

export default FaqSection
