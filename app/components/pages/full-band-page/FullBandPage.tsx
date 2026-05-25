'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Header from './Header'
import ImagePlaceholder from '../../ui/ImagePlaceholder'

// ─── What's included overview ─────────────────────────────────────────────────

const pillars = [
  {
    icon: (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M9 18V5l12-2v13' /><circle cx='6' cy='18' r='3' /><circle cx='18' cy='16' r='3' />
      </svg>
    ),
    title: 'Front of House',
    desc: 'RCF ART mains with optional subs, Allen & Heath SQ5 digital mixer, multitrack-ready routing for clean, consistent output at any venue size.',
  },
  {
    icon: (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z' /><path d='M19 10v2a7 7 0 0 1-14 0v-2' /><line x1='12' y1='19' x2='12' y2='23' /><line x1='8' y1='23' x2='16' y2='23' />
      </svg>
    ),
    title: 'Wireless & Mics',
    desc: 'Mipro ACT 311B wireless systems for vocals and host. Wired instrument mics, DI boxes for keys/acoustic, and a spare handheld always on standby.',
  },
  {
    icon: (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <rect x='1' y='3' width='15' height='13' rx='1' /><polygon points='16 8 20 8 23 11 23 16 16 16 16 8' /><circle cx='5.5' cy='18.5' r='2.5' /><circle cx='18.5' cy='18.5' r='2.5' />
      </svg>
    ),
    title: 'Stage Monitors',
    desc: '2–4 floor wedges or IEM sends, configurable per performer. Separate mixes for vocals, instruments, and the drummer so everyone hears what they need.',
  },
  {
    icon: (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <circle cx='12' cy='12' r='5' /><line x1='12' y1='1' x2='12' y2='3' /><line x1='12' y1='21' x2='12' y2='23' /><line x1='4.22' y1='4.22' x2='5.64' y2='5.64' /><line x1='18.36' y1='18.36' x2='19.78' y2='19.78' /><line x1='1' y1='12' x2='3' y2='12' /><line x1='21' y1='12' x2='23' y2='12' /><line x1='4.22' y1='19.78' x2='5.64' y2='18.36' /><line x1='18.36' y1='5.64' x2='19.78' y2='4.22' />
      </svg>
    ),
    title: 'Stage Lighting',
    desc: 'Front wash (amber/white for skin tones), backdrop and effect lights, movement/wash lights scaled to stage size. Looks great on camera too.',
  },
  {
    icon: (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M2 20h.01M7 20v-4'/><path d='M12 20v-8'/><path d='M17 20V8'/><path d='M22 4v16'/></svg>
    ),
    title: 'Backline',
    desc: 'Pearl Export drum kit, Laney LX120R guitar amps (dual), GK MB115 bass amp — all stage-ready and tuned before your event.',
  },
  {
    icon: (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'/><circle cx='9' cy='7' r='4'/><path d='M23 21v-2a4 4 0 0 0-3-3.87'/><path d='M16 3.13a4 4 0 0 1 0 7.75'/>
      </svg>
    ),
    title: 'Crew & Transport',
    desc: 'Experienced audio tech crew handles full setup, sound check, and pack-down. Equipment transport included within Cavite.',
  },
]

const WhatWeOffer = () => (
  <section className='w-full bg-zinc-950 py-24 px-6'>
    <div className='max-w-7xl mx-auto flex flex-col gap-14'>
      <motion.div
        className='text-center'
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>Everything Included</p>
        <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white'>What You Get</h2>
        <p className='text-zinc-500 text-sm max-w-xl mx-auto mt-4 leading-relaxed'>
          A full band setup covers every layer — from front-of-house audio to the drum kit on stage. Here&apos;s what&apos;s in every booking.
        </p>
      </motion.div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5'>
        {pillars.map((p, i) => (
          <motion.div
            key={i}
            className='bg-zinc-950 p-8 flex flex-col gap-4 group hover:bg-zinc-900/60 transition-colors duration-300'
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <div className='w-11 h-11 border border-amber-400/25 flex items-center justify-center text-amber-400 group-hover:border-amber-400/60 group-hover:bg-amber-400/8 transition-all duration-300'>
              {p.icon}
            </div>
            <div>
              <h3 className='font-oswald text-lg font-bold uppercase text-white mb-2 group-hover:text-amber-400 transition-colors duration-300'>{p.title}</h3>
              <p className='text-xs text-zinc-500 leading-relaxed'>{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

// ─── Equipment showcase split ─────────────────────────────────────────────────

const EquipmentSplit = () => (
  <section className='w-full bg-black py-24 px-6'>
    <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
      <motion.div
        className='flex flex-col gap-6'
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div>
          <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>Our Gear</p>
          <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white leading-tight'>
            Professional-Grade<br />at Every Position
          </h2>
        </div>
        <p className='text-sm text-zinc-400 leading-relaxed'>
          We invest in reliable, mid-to-high quality equipment because dropouts and muddy mixes aren&apos;t options on event day. Every piece is maintained, tested, and ready before your call time.
        </p>

        <div className='flex flex-col gap-3'>
          {[
            ['RCF ART 745-A', 'Main speakers — clear vocals, strong output'],
            ['Allen & Heath SQ5', 'Digital FOH mixer — multitrack, scene recall'],
            ['Mipro ACT 311B', 'Wireless mic system — stable RF in busy venues'],
            ['Pearl Export Kit', '5-piece drum kit with hardware and rug'],
            ['Laney LX120R ×2', 'Guitar amps — clean headroom and drive'],
            ['GK MB115', 'Bass amp — tight, punchy low-end'],
          ].map(([gear, role], i) => (
            <motion.div
              key={i}
              className='flex items-start justify-between gap-4 py-3 border-b border-white/5 group'
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
            >
              <span className='font-oswald text-sm font-bold uppercase text-white group-hover:text-amber-400 transition-colors duration-300'>{gear}</span>
              <span className='text-xs text-zinc-500 text-right max-w-[55%]'>{role}</span>
            </motion.div>
          ))}
        </div>

        <div className='pt-2'>
          <Link
            href='/full-band-setup/backline'
            className='inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-amber-400 border border-amber-400/30 px-7 py-3 hover:border-amber-400/70 hover:bg-amber-400/6 transition-all duration-300'
          >
            See Backline Details
            <svg width='14' height='14' viewBox='0 0 14 14' fill='none'>
              <path d='M2 7h10M8 3l4 4-4 4' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/>
            </svg>
          </Link>
        </div>
      </motion.div>

      {/* Image grid */}
      <motion.div
        className='grid grid-cols-2 gap-2'
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className='col-span-2 relative h-52 overflow-hidden'>
          <img src='/backgrounds/full-band-background.jpg' alt='Full band setup' className='w-full h-full object-cover' />
          <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent' />
        </div>
        <div className='relative h-40 overflow-hidden'>
          <img src='/backline/pearl-drums.jpg' alt='Pearl drums' className='w-full h-full object-cover' />
        </div>
        <div className='relative h-40 overflow-hidden'>
          <img src='/backline/laney-amp.jpg' alt='Laney amp' className='w-full h-full object-cover' />
        </div>
      </motion.div>
    </div>
  </section>
)

// ─── Event types this fits ────────────────────────────────────────────────────

const eventFits = [
  { label: 'Campus Shows', img: '/event-types/school-full-band.jpg' },
  { label: 'Corporate Nights', img: '/event-types/corporate.jpg' },
  { label: 'Church Events', img: '/event-types/church-anniversary.jpg' },
  { label: 'Gymnasium Events', img: '/event-types/gymnasium.jpg' },
]

const EventFits = () => (
  <section className='w-full bg-zinc-950 py-24 px-6'>
    <div className='max-w-7xl mx-auto flex flex-col gap-12'>
      <motion.div
        className='text-center'
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>Perfect For</p>
        <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white'>Where We Play</h2>
      </motion.div>

      <div className='grid grid-cols-2 lg:grid-cols-4 gap-3'>
        {eventFits.map((e, i) => (
          <motion.div
            key={i}
            className='relative h-56 overflow-hidden group'
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <img src={e.img} alt={e.label} className='absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105' />
            <div className='absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500' />
            <div className='absolute inset-0 bg-gradient-to-t from-black/80 to-transparent' />
            <div className='absolute bottom-0 left-0 right-0 p-4'>
              <div className='w-5 h-0.5 bg-amber-400 mb-2 group-hover:w-8 transition-all duration-300' />
              <h3 className='font-oswald text-base font-bold uppercase text-white'>{e.label}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

// ─── Gallery strip ────────────────────────────────────────────────────────────

const galleryImages = [
  { src: '/backgrounds/band-bg-ngis.jpg', real: true, label: 'Live performance' },
  { src: '/who-we-are/who-we-are-1.jpg', real: true, label: 'Event setup' },
  { src: '/who-we-are/what-we-do-1.jpg', real: true, label: 'Audio desk' },
  { src: null, real: false, label: 'Stage setup photo' },
  { src: '/packages-sample-images/school-full-band/school-full-band-1.jpg', real: true, label: 'School full band' },
  { src: null, real: false, label: 'Monitor mix setup' },
]

const GalleryStrip = () => (
  <section className='w-full bg-black py-20 px-6'>
    <div className='max-w-7xl mx-auto flex flex-col gap-10'>
      <motion.div
        className='flex flex-col md:flex-row md:items-end justify-between gap-4'
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-2'>In Action</p>
          <h2 className='font-oswald text-2xl lg:text-4xl font-bold uppercase text-white'>Full Band Gallery</h2>
        </div>
      </motion.div>

      <div className='grid grid-cols-2 md:grid-cols-3 gap-2 auto-rows-[200px]'>
        {galleryImages.map((img, i) => (
          <motion.div
            key={i}
            className='relative overflow-hidden group'
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
          >
            {img.real && img.src ? (
              <>
                <img src={img.src} alt={img.label} className='absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105' />
                <div className='absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500' />
              </>
            ) : (
              <ImagePlaceholder label={img.label} className='absolute inset-0 w-full h-full' />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

// ─── CTA ──────────────────────────────────────────────────────────────────────

const FullBandCTA = () => (
  <section className='w-full relative overflow-hidden py-24 px-6 text-center'>
    <div className='absolute inset-0'>
      <img src='/backgrounds/cta-bg.jpg' alt='' className='w-full h-full object-cover' />
      <div className='absolute inset-0 bg-black/78' />
    </div>
    <div
      className='spotlight-pulse absolute inset-0 pointer-events-none'
      style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(245,158,11,0.1) 0%, transparent 70%)' }}
    />
    <div className='absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent' />

    <motion.div
      className='relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-6'
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold'>Book Your Band Setup</p>
      <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white leading-tight'>
        Ready to Bring<br />the Full Sound?
      </h2>
      <p className='text-zinc-400 text-sm leading-relaxed max-w-md'>
        Tell us your date, venue, and lineup. We&apos;ll configure the right rig for your show.
      </p>
      <div className='flex flex-col sm:flex-row gap-4 mt-2'>
        <Link
          href='/full-band-setup/inclusions'
          className='px-10 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-sm uppercase tracking-widest hover:from-amber-400 hover:to-orange-400 hover:scale-105 transition-all duration-300 shadow-lg shadow-amber-500/20 text-center'
        >
          View Packages
        </Link>
        <Link
          href='/contact'
          className='px-10 py-3.5 border border-white/25 text-white font-semibold text-sm uppercase tracking-widest hover:border-amber-400/60 hover:text-amber-400 transition-all duration-300 text-center'
        >
          Get a Quote
        </Link>
      </div>
    </motion.div>
  </section>
)

// ─── Page ─────────────────────────────────────────────────────────────────────

const FullBandPage = () => (
  <div className='flex flex-col bg-zinc-950'>
    <Header title='We Care About the Sound of Your Performers' bgType='full-band-setup' />
    <WhatWeOffer />
    <EquipmentSplit />
    <EventFits />
    <GalleryStrip />
    <FullBandCTA />
  </div>
)

export default FullBandPage
