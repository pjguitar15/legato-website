'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useRouter } from 'next/navigation'

const VideoBackground = ({ forHero }: { forHero?: boolean }) => {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  const router = useRouter()
  const imageSrc = '/backgrounds/hero-img.jpg'

  return (
    <div
      ref={sectionRef}
      className='relative w-full h-[75vh] sm:h-[82vh] lg:h-[90vh] overflow-hidden bg-black'
    >
      {/* Background image with parallax */}
      <motion.div
        className='absolute inset-x-0 -top-[12%] -bottom-[12%] will-change-transform'
        style={{ y: backgroundY }}
        initial={{ scale: 1.08, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={imageSrc}
          alt=''
          className='h-full w-full object-cover'
          draggable={false}
        />
      </motion.div>

      {/* Base dark overlay */}
      <motion.div
        className='absolute inset-0 bg-black/65'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />

      {/* Spotlight glow — warm amber center */}
      <div
        className='spotlight-pulse absolute inset-0 pointer-events-none'
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(245,158,11,0.18) 0%, rgba(249,115,22,0.08) 40%, transparent 70%)',
        }}
      />

      {/* Edge vignette */}
      <div
        className='absolute inset-0 pointer-events-none'
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.55) 80%, rgba(0,0,0,0.85) 100%)',
        }}
      />

      {/* Bottom gradient fade */}
      <div className='absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none' />

      {/* Hero Content */}
      <motion.div
        className='relative z-10 flex flex-col items-center justify-center h-full gap-5 text-center px-6'
        initial='hidden'
        animate='show'
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
        }}
      >
        {forHero && (
          <motion.p
            className='text-xs sm:text-sm uppercase tracking-[0.25em] text-amber-400 font-semibold'
            variants={{
              hidden: { y: 12, opacity: 0 },
              show: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            Cavite&apos;s Premier Event Production
          </motion.p>
        )}

        <motion.h1
          className={`font-oswald font-bold uppercase leading-none ${
            forHero
              ? 'text-5xl sm:text-7xl lg:text-9xl bg-gradient-to-r from-amber-300 via-orange-400 to-amber-500 bg-clip-text text-transparent drop-shadow-2xl'
              : 'text-4xl sm:text-6xl lg:text-8xl text-white'
          }`}
          variants={{
            hidden: { y: 30, opacity: 0, filter: 'blur(10px)' },
            show: {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          {forHero ? 'Legato Sounds & Lights' : 'About Legato'}
        </motion.h1>

        <motion.h2
          className='uppercase tracking-[0.2em] text-zinc-300 text-xs sm:text-base font-medium max-w-xl'
          variants={{
            hidden: { y: 14, opacity: 0, filter: 'blur(6px)' },
            show: {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          {forHero
            ? 'Turning Events Into Experiences'
            : 'Who We Are • What We Do'}
        </motion.h2>

        {forHero && (
          <motion.div
            className='flex flex-col sm:flex-row gap-4 mt-4'
            variants={{
              hidden: { y: 20, opacity: 0 },
              show: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            <button
              onClick={() => router.push('/sounds-and-lights')}
              className='px-8 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-sm uppercase tracking-widest hover:from-amber-400 hover:to-orange-400 hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg shadow-amber-500/25'
            >
              View Packages
            </button>
            <button
              onClick={() => router.push('/contact')}
              className='px-8 py-3.5 bg-transparent border border-white/30 text-white font-semibold text-sm uppercase tracking-widest hover:border-amber-400 hover:text-amber-400 transition-all duration-300 cursor-pointer'
            >
              Book Now
            </button>
          </motion.div>
        )}
      </motion.div>

      {/* Scroll indicator */}
      {forHero && (
        <div className='scroll-bounce absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5'>
          <span className='text-[10px] uppercase tracking-widest text-white/40'>Scroll</span>
          <svg width='16' height='16' viewBox='0 0 16 16' fill='none' className='text-amber-400/60'>
            <path d='M8 2v12M8 14l-4-4M8 14l4-4' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/>
          </svg>
        </div>
      )}
    </div>
  )
}

export default VideoBackground
