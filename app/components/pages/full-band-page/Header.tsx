'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { IoArrowBackOutline } from 'react-icons/io5'
import { coverImages, EventTypes } from '@/constants/eventTypes'

const Header = ({
  hideButtons,
  title,
  bgType,
}: {
  hideButtons?: boolean
  title: string
  bgType: EventTypes
}) => {
  const coverImage = coverImages[bgType] ?? '/backgrounds/band-bg-ngis.jpg'

  return (
    <section className='relative w-full overflow-hidden lg:min-h-[55vh] flex items-stretch'>
      {/* Background */}
      <motion.img
        src={coverImage}
        alt='header'
        className='absolute inset-0 h-full w-full object-cover will-change-transform'
        initial={{ scale: 1.1 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Overlays */}
      <motion.div
        className='absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      />
      <div
        className='absolute inset-0 pointer-events-none'
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 60%, rgba(245,158,11,0.1) 0%, transparent 65%)',
        }}
      />
      {/* Bottom fade */}
      <div className='absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none' />

      {/* Content */}
      <motion.div
        className='relative z-10 w-full'
        initial='hidden'
        animate='show'
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.09, delayChildren: 0.3 } },
        }}
      >
        <div className='mx-auto w-full max-w-6xl px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-28 pb-12 lg:pb-16 flex flex-col items-center justify-end text-center gap-4'>
          <motion.p
            className='text-[11px] sm:text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold'
            variants={{
              hidden: { y: 10, opacity: 0 },
              show: { y: 0, opacity: 1, transition: { duration: 0.6 } },
            }}
          >
            Full Band Events
          </motion.p>

          <motion.h1
            className='font-oswald text-white font-bold uppercase tracking-wide text-4xl sm:text-5xl lg:text-7xl leading-tight max-w-[20ch]'
            variants={{
              hidden: { y: 24, opacity: 0, filter: 'blur(8px)' },
              show: {
                y: 0,
                opacity: 1,
                filter: 'blur(0px)',
                transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {title}
          </motion.h1>

          {!hideButtons ? (
            <motion.div
              className='mt-3 flex flex-col sm:flex-row gap-3'
              variants={{
                hidden: { y: 14, opacity: 0 },
                show: { y: 0, opacity: 1, transition: { duration: 0.6 } },
              }}
            >
              <Link
                href='/full-band-setup/inclusions'
                className='px-7 py-3.5 text-sm font-bold uppercase tracking-widest bg-gradient-to-r from-amber-500 to-orange-500 text-black hover:from-amber-400 hover:to-orange-400 hover:scale-105 transition-all duration-300 text-center shadow-lg shadow-amber-500/20'
              >
                View Inclusions
              </Link>
              <Link
                href='/full-band-setup/backline'
                className='px-7 py-3.5 text-sm font-semibold uppercase tracking-widest border border-white/30 text-white hover:border-amber-400/60 hover:text-amber-400 transition-all duration-300 text-center'
              >
                Backline Rental
              </Link>
            </motion.div>
          ) : (
            <motion.div
              className='mt-2'
              variants={{
                hidden: { y: 12, opacity: 0 },
                show: { y: 0, opacity: 1, transition: { duration: 0.6 } },
              }}
            >
              <Link
                href='/full-band-setup'
                className='inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white/70 hover:text-amber-400 transition-colors duration-300'
              >
                <IoArrowBackOutline />
                Back to Full Band Setup
              </Link>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  )
}

export default Header
