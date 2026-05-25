'use client'

import { motion } from 'framer-motion'
import ImagePlaceholder from '../ui/ImagePlaceholder'

const highlights = [
  { label: 'Drummer', desc: 'Years of performing on stage shaped how Legato thinks about live sound.' },
  { label: 'Audio Engineer', desc: 'Hands-on experience mixing live events — not just setting levels, but reading the room.' },
  { label: 'Business Graduate', desc: 'Runs Legato like a service business should be run: reliable, communicative, on time.' },
]

const FounderSection = () => {
  return (
    <section className='w-full bg-zinc-950 py-24 px-6 overflow-hidden'>
      <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center'>

        {/* Image column */}
        <motion.div
          className='relative'
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Main founder photo */}
          <div className='relative aspect-[3/4] max-w-sm mx-auto lg:mx-0 overflow-hidden'>
            <img
              src='/philson.png'
              alt='Philcob Suzuki — Founder, Legato Sounds & Lights'
              className='w-full h-full object-cover object-top'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent' />

            {/* Name tag bottom overlay */}
            <div className='absolute bottom-0 left-0 right-0 p-6'>
              <p className='font-oswald text-xl font-bold uppercase text-white'>Philcob Suzuki</p>
              <p className='text-xs uppercase tracking-widest text-amber-400 mt-0.5'>Founder & Lead Engineer</p>
            </div>

            {/* Amber frame accent */}
            <div className='absolute top-0 left-0 w-12 h-0.5 bg-amber-400' />
            <div className='absolute top-0 left-0 w-0.5 h-12 bg-amber-400' />
            <div className='absolute bottom-0 right-0 w-12 h-0.5 bg-amber-400' />
            <div className='absolute bottom-0 right-0 w-0.5 h-12 bg-amber-400' />
          </div>

          {/* Floating secondary image (placeholder) */}
          <motion.div
            className='absolute -bottom-8 -right-4 lg:right-8 w-36 h-48 border-2 border-zinc-950 overflow-hidden shadow-2xl hidden sm:block'
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <ImagePlaceholder label='Event photo' className='w-full h-full' />
          </motion.div>

          {/* Experience badge */}
          <motion.div
            className='absolute -top-4 -right-4 lg:right-12 bg-gradient-to-br from-amber-500 to-orange-600 p-4 text-black hidden sm:flex flex-col items-center justify-center w-20 h-20 shadow-xl'
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className='font-oswald text-2xl font-bold leading-none'>5+</span>
            <span className='text-[9px] uppercase font-bold text-center leading-tight mt-0.5'>Years of Events</span>
          </motion.div>
        </motion.div>

        {/* Text column */}
        <motion.div
          className='flex flex-col gap-6'
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>
              The Story
            </p>
            <h2 className='font-oswald text-3xl lg:text-4xl font-bold uppercase text-white leading-tight'>
              Built by a Musician,<br />Run for Events
            </h2>
          </div>

          <p className='text-sm text-zinc-400 leading-relaxed'>
            Legato started as a passion project by <span className='text-white font-semibold'>Philcob Suzuki</span> — drummer, business management graduate, and audio engineer. Combining his experience on stage with his understanding of how events should run, Legato has grown into one of Cavite&apos;s trusted sounds and lights providers.
          </p>
          <p className='text-sm text-zinc-400 leading-relaxed'>
            From basic packages for intimate weddings to full-band setups with professional wireless mics and digital mixing, Legato focuses on <span className='text-amber-400'>clarity, reliability, and a smooth experience</span> — for both clients and performers.
          </p>

          {/* Highlights */}
          <div className='flex flex-col gap-4 pt-2'>
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                className='flex gap-4 items-start group'
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.1 + i * 0.1 }}
              >
                <div className='w-8 h-8 bg-amber-400/10 border border-amber-400/25 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-amber-400/20 transition-colors duration-300'>
                  <div className='w-1.5 h-1.5 bg-amber-400 rounded-full' />
                </div>
                <div>
                  <p className='font-semibold text-sm text-white'>{h.label}</p>
                  <p className='text-xs text-zinc-500 mt-0.5 leading-relaxed'>{h.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Signature-style quote */}
          <blockquote className='border-l-2 border-amber-400 pl-5 mt-2'>
            <p className='text-sm text-zinc-300 italic leading-relaxed'>
              &ldquo;Every event deserves great sound. That&apos;s not a luxury — it&apos;s the baseline we work from.&rdquo;
            </p>
            <footer className='text-xs text-amber-400 mt-2 uppercase tracking-wider font-semibold'>
              — Philcob Suzuki, Founder
            </footer>
          </blockquote>
        </motion.div>

      </div>
    </section>
  )
}

export default FounderSection
