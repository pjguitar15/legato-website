'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import ImagePlaceholder from '../ui/ImagePlaceholder'

// ─── Hero ─────────────────────────────────────────────────────────────────────

const LedWallHero = () => (
  <div className='relative w-full h-[75vh] sm:h-[85vh] lg:h-[92vh] overflow-hidden bg-black'>
    <motion.img
      src='/led-wall/led-wall.jpg'
      alt='LED Wall setup'
      className='absolute inset-0 h-full w-full object-cover object-center will-change-transform'
      initial={{ scale: 1.1 }}
      animate={{ scale: 1.0 }}
      transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
    />
    <motion.div
      className='absolute inset-0 bg-black/55'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9 }}
    />
    {/* Bottom fade to page bg */}
    <div className='absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none' />

    <motion.div
      className='absolute inset-0 flex flex-col items-center justify-center text-center px-6 gap-5'
      initial='hidden'
      animate='show'
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } }}
    >
      <motion.p
        className='text-xs uppercase tracking-[0.3em] text-amber-400 font-semibold'
        variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
      >
        Legato Sounds &amp; Lights
      </motion.p>
      <motion.h1
        className='font-oswald font-bold uppercase text-white text-6xl sm:text-8xl lg:text-[10rem] leading-none'
        variants={{
          hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
          show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] } },
        }}
      >
        LED Wall
      </motion.h1>
      <motion.p
        className='text-zinc-300 text-sm sm:text-lg uppercase tracking-[0.2em] max-w-md'
        variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
      >
        Big visuals. Bigger impact.
      </motion.p>
      <motion.div
        className='flex gap-4 mt-2'
        variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
      >
        <Link
          href='/contact'
          className='px-8 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-sm uppercase tracking-widest hover:from-amber-400 hover:to-orange-400 hover:scale-105 transition-all duration-300 shadow-lg shadow-amber-500/25'
        >
          Request a Quote
        </Link>
        <a
          href='#what-it-does'
          className='px-8 py-3.5 border border-white/25 text-white font-semibold text-sm uppercase tracking-widest hover:border-amber-400/60 hover:text-amber-400 transition-all duration-300'
        >
          Learn More
        </a>
      </motion.div>
    </motion.div>
  </div>
)

// ─── What it does ─────────────────────────────────────────────────────────────

const benefits = [
  {
    icon: (
      <svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <rect x='2' y='3' width='20' height='14' rx='2' /><line x1='8' y1='21' x2='16' y2='21' /><line x1='12' y1='17' x2='12' y2='21' />
      </svg>
    ),
    title: 'Stage Backdrop',
    desc: 'Replace static backdrops with a dynamic, full-color LED canvas that reacts to your event theme.',
  },
  {
    icon: (
      <svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <circle cx='12' cy='12' r='10' /><polygon points='10 8 16 12 10 16 10 8' />
      </svg>
    ),
    title: 'Live Video & IMAG',
    desc: 'Magnify your performers, speakers, or ceremony moments so everyone in the venue sees clearly.',
  },
  {
    icon: (
      <svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M12 2L2 7l10 5 10-5-10-5z' /><path d='M2 17l10 5 10-5' /><path d='M2 12l10 5 10-5' />
      </svg>
    ),
    title: 'Branded Content',
    desc: 'Display sponsor logos, event branding, countdown timers, or custom motion graphics.',
  },
  {
    icon: (
      <svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' />
      </svg>
    ),
    title: 'Atmosphere',
    desc: 'From subtle ambient visuals for weddings to full concert-style video walls for stadium events.',
  },
]

const WhatItDoes = () => (
  <section id='what-it-does' className='w-full bg-zinc-950 py-24 px-6'>
    <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
      {/* Text */}
      <motion.div
        className='flex flex-col gap-6'
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>What It Does</p>
          <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white leading-tight'>
            Your Event,<br />On a Bigger Screen
          </h2>
        </div>
        <p className='text-sm text-zinc-400 leading-relaxed'>
          An LED wall isn&apos;t just a screen — it&apos;s the visual centerpiece of your event. Whether you need a dynamic backdrop behind a live band, a corporate presentation display, or a cinematic setup for a wedding ceremony, our modular LED panels deliver sharp, vibrant visuals at any size.
        </p>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2'>
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              className='flex gap-3 items-start group'
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
            >
              <div className='w-9 h-9 border border-amber-400/25 flex items-center justify-center text-amber-400 flex-shrink-0 group-hover:border-amber-400/60 group-hover:bg-amber-400/8 transition-all duration-300'>
                {b.icon}
              </div>
              <div>
                <p className='font-semibold text-sm text-white'>{b.title}</p>
                <p className='text-xs text-zinc-500 mt-0.5 leading-relaxed'>{b.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Image */}
      <motion.div
        className='relative'
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className='relative aspect-[4/3] overflow-hidden'>
          <img src='/backgrounds/led-wall.jpg' alt='LED Wall in action' className='w-full h-full object-cover' />
          <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent' />
          <div className='absolute top-0 right-0 w-12 h-0.5 bg-amber-400' />
          <div className='absolute top-0 right-0 w-0.5 h-12 bg-amber-400' />
          <div className='absolute bottom-0 left-0 w-12 h-0.5 bg-amber-400' />
          <div className='absolute bottom-0 left-0 w-0.5 h-12 bg-amber-400' />
        </div>
        {/* Floating stat */}
        <motion.div
          className='absolute -bottom-5 -right-4 sm:right-6 bg-gradient-to-br from-amber-500 to-orange-600 p-4 text-black flex flex-col items-center justify-center w-24 h-24 shadow-xl'
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <span className='font-oswald text-2xl font-bold leading-none'>HD</span>
          <span className='text-[9px] uppercase font-bold text-center leading-tight mt-1'>Full Color Output</span>
        </motion.div>
      </motion.div>
    </div>
  </section>
)

// ─── Specs ────────────────────────────────────────────────────────────────────

const specs = [
  { label: 'Panel Type', value: 'Indoor / Outdoor Modular LED' },
  { label: 'Pixel Pitch', value: 'P2.9 / P3.9 / P4.8' },
  { label: 'Resolution', value: 'Full HD up to 4K source input' },
  { label: 'Brightness', value: '1,000–5,000 nits depending on panel' },
  { label: 'Refresh Rate', value: '3,840 Hz — flicker-free on camera' },
  { label: 'Common Sizes', value: '3×2m · 4×2.5m · 6×3m · custom' },
  { label: 'Content Input', value: 'HDMI, DVI, SDI, NovaStar Processor' },
  { label: 'Power', value: 'Standard 220V — crew-managed on site' },
]

const SpecsSection = () => (
  <section className='w-full bg-black py-24 px-6'>
    <div className='max-w-6xl mx-auto flex flex-col gap-12'>
      <motion.div
        className='text-center'
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>Technical</p>
        <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white'>Specifications</h2>
      </motion.div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5'>
        {specs.map((s, i) => (
          <motion.div
            key={i}
            className='bg-zinc-950 px-8 py-5 flex items-center justify-between gap-6 group hover:bg-zinc-900/60 transition-colors duration-300'
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
          >
            <span className='text-xs uppercase tracking-wider text-zinc-500 font-semibold'>{s.label}</span>
            <span className='text-sm text-white font-medium text-right group-hover:text-amber-400 transition-colors duration-300'>{s.value}</span>
          </motion.div>
        ))}
      </div>

      <motion.p
        className='text-center text-xs text-zinc-600 max-w-lg mx-auto leading-relaxed'
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        Specifications may vary by package and availability. Contact us for exact sizing and configuration options for your venue.
      </motion.p>
    </div>
  </section>
)

// ─── Gallery ──────────────────────────────────────────────────────────────────

const galleryItems = [
  { src: '/led-wall/led-wall.jpg', label: 'LED Wall — Corporate Setup', real: true, span: 'col-span-2 row-span-2' },
  { label: 'Concert stage backdrop', real: false },
  { label: 'Wedding ceremony display', real: false },
  { label: 'IMAG / live video feed', real: false },
  { label: 'Corporate presentation', real: false, span: 'col-span-2' },
  { label: 'Church anniversary setup', real: false },
  { label: 'Outdoor event — night', real: false },
]

const GallerySection = () => (
  <section className='w-full bg-zinc-950 py-24 px-6'>
    <div className='max-w-7xl mx-auto flex flex-col gap-10'>
      <motion.div
        className='text-center'
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>Setups</p>
        <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white'>LED Wall Gallery</h2>
        <p className='text-zinc-500 text-sm mt-3'>More photos coming soon — follow us on Facebook for live event coverage.</p>
      </motion.div>

      <div className='grid grid-cols-2 md:grid-cols-4 gap-2 auto-rows-[180px]'>
        {galleryItems.map((item, i) => (
          <motion.div
            key={i}
            className={`relative overflow-hidden min-h-[180px] ${item.span ?? ''}`}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
          >
            {item.real && item.src ? (
              <>
                <img src={item.src} alt={item.label} className='absolute inset-0 w-full h-full object-cover' />
                <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent' />
                <div className='absolute bottom-4 left-4'>
                  <p className='text-xs text-amber-400 uppercase tracking-widest font-semibold'>{item.label}</p>
                </div>
              </>
            ) : (
              <ImagePlaceholder label={item.label} className='absolute inset-0 w-full h-full' />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

// ─── Use Cases ────────────────────────────────────────────────────────────────

const useCases = [
  {
    img: '/event-types/corporate.jpg',
    title: 'Corporate Events',
    desc: 'Presentations, product launches, and award nights with vivid display screens.',
  },
  {
    img: '/event-types/simple-wedding.jpg',
    title: 'Weddings',
    desc: 'Display the couple\'s video montage, photo slideshows, or live ceremony feed.',
  },
  {
    img: '/backgrounds/band-bg-ngis.jpg',
    title: 'Live Concerts',
    desc: 'Full stage backdrop and IMAG for performers and large crowd productions.',
  },
  {
    img: '/event-types/church-anniversary.jpg',
    title: 'Church Events',
    desc: 'Song lyrics, scripture displays, and live feed for large congregations.',
  },
]

const UseCasesSection = () => (
  <section className='w-full bg-black py-24 px-6'>
    <div className='max-w-7xl mx-auto flex flex-col gap-12'>
      <motion.div
        className='text-center'
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>Perfect For</p>
        <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white'>Where We Use It</h2>
      </motion.div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
        {useCases.map((c, i) => (
          <motion.div
            key={i}
            className='relative overflow-hidden group h-72 cursor-default'
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <img src={c.img} alt={c.title} className='absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105' />
            <div className='absolute inset-0 bg-black/50 group-hover:bg-black/35 transition-colors duration-500' />
            <div className='absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent' />
            <div className='absolute bottom-0 left-0 right-0 p-5'>
              <div className='w-6 h-0.5 bg-amber-400 mb-3 group-hover:w-10 transition-all duration-300' />
              <h3 className='font-oswald text-lg font-bold uppercase text-white'>{c.title}</h3>
              <p className='text-xs text-zinc-400 mt-1 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300'>{c.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

// ─── CTA ──────────────────────────────────────────────────────────────────────

const LedWallCTA = () => {
  const router = useRouter()
  return (
    <section className='w-full relative overflow-hidden py-28 px-6 text-center'>
      <div className='absolute inset-0'>
        <img src='/backgrounds/cta-bg.jpg' alt='' className='w-full h-full object-cover' />
        <div className='absolute inset-0 bg-black/75' />
      </div>
      <div
        className='spotlight-pulse absolute inset-0 pointer-events-none'
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(245,158,11,0.12) 0%, transparent 70%)' }}
      />
      <div className='absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent' />

      <motion.div
        className='relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-6'
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold'>Ready to Go Big?</p>
        <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white leading-tight'>
          Add an LED Wall<br />to Your Event
        </h2>
        <p className='text-zinc-400 text-sm leading-relaxed max-w-md'>
          Available as an add-on to any sounds &amp; lights package or as a standalone rental. Contact us to discuss sizing, content, and pricing for your venue.
        </p>
        <div className='flex flex-col sm:flex-row gap-4 mt-2'>
          <button
            onClick={() => router.push('/contact')}
            className='px-10 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-sm uppercase tracking-widest hover:from-amber-400 hover:to-orange-400 hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg shadow-amber-500/20'
          >
            Request a Quote
          </button>
          <button
            onClick={() => router.push('/sounds-and-lights')}
            className='px-10 py-3.5 border border-white/25 text-white font-semibold text-sm uppercase tracking-widest hover:border-amber-400/60 hover:text-amber-400 transition-all duration-300 cursor-pointer'
          >
            View All Packages
          </button>
        </div>
      </motion.div>
    </section>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const LedWallPage = () => (
  <div className='flex flex-col bg-zinc-950'>
    <LedWallHero />
    <WhatItDoes />
    <SpecsSection />
    <GallerySection />
    <UseCasesSection />
    <LedWallCTA />
  </div>
)

export default LedWallPage
