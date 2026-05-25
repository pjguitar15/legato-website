'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const eventCategories = [
  {
    label: 'Corporate Events',
    sub: 'Conferences, launches, seminars',
    img: '/event-types/corporate.jpg',
    href: '/sounds-and-lights/corporate-events',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    label: 'Wedding Setup',
    sub: 'Intimate to grand receptions',
    img: '/event-types/simple-wedding.jpg',
    href: '/sounds-and-lights/simple-wedding-setup',
    span: '',
  },
  {
    label: 'Church Anniversary',
    sub: 'Worship events & celebrations',
    img: '/event-types/church-anniversary.jpg',
    href: '/sounds-and-lights/church-anniversary',
    span: '',
  },
  {
    label: 'Gymnasium Events',
    sub: 'Large-scale crowd productions',
    img: '/event-types/gymnasium.jpg',
    href: '/sounds-and-lights/gymnasium-events',
    span: '',
  },
  {
    label: 'Outdoor School Setup',
    sub: 'Campus shows & field events',
    img: '/event-types/school-full-band.jpg',
    href: '/sounds-and-lights/school-full-band',
    span: '',
  },
  {
    label: 'Cozy / Indoor Gigs',
    sub: 'Resto-bars, cafes & lounges',
    img: '/event-types/cozy-cove.jpg',
    href: '/sounds-and-lights/cozy-cove-style',
    span: '',
  },
]

const EventTypesGrid = () => {
  return (
    <section className='w-full bg-zinc-950 py-24 px-6'>
      <div className='max-w-7xl mx-auto flex flex-col gap-12'>
        {/* Header */}
        <motion.div
          className='text-center'
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>
            We Cover All Occasions
          </p>
          <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white'>
            Events We Power
          </h2>
        </motion.div>

        {/* Bento grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3 h-auto lg:h-[600px]'>
          {eventCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`relative overflow-hidden group cursor-pointer ${cat.span} min-h-[220px]`}
            >
              <Link href={cat.href} className='absolute inset-0 z-10' aria-label={cat.label} />

              {/* Image */}
              <img
                src={cat.img}
                alt={cat.label}
                className='absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108'
              />

              {/* Base overlay */}
              <div className='absolute inset-0 bg-black/50 group-hover:bg-black/35 transition-colors duration-500' />

              {/* Bottom gradient */}
              <div className='absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent' />

              {/* Amber left border accent */}
              <div className='absolute left-0 top-6 bottom-6 w-0.5 bg-gradient-to-b from-transparent via-amber-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500' />

              {/* Content */}
              <div className='absolute bottom-0 left-0 right-0 p-5 z-10'>
                <p className='text-xs uppercase tracking-widest text-amber-400 font-semibold mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                  View Packages
                </p>
                <h3 className='font-oswald text-xl lg:text-2xl font-bold uppercase text-white leading-tight'>
                  {cat.label}
                </h3>
                <p className='text-xs text-white/55 mt-1'>{cat.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* See all link */}
        <motion.div
          className='text-center'
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link
            href='/sounds-and-lights'
            className='inline-flex items-center gap-2 text-sm uppercase tracking-widest text-amber-400 border border-amber-400/30 px-8 py-3 hover:border-amber-400/70 hover:bg-amber-400/6 transition-all duration-300'
          >
            Browse All Packages
            <svg width='14' height='14' viewBox='0 0 14 14' fill='none'>
              <path d='M2 7h10M8 3l4 4-4 4' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/>
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default EventTypesGrid
