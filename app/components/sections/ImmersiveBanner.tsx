'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useRouter } from 'next/navigation'

interface ImmersiveBannerProps {
  imageSrc: string
  heading: string
  subheading?: string
  ctaText?: string
  ctaHref?: string
  dimness?: number
}

const ImmersiveBanner = ({
  imageSrc,
  heading,
  subheading,
  ctaText,
  ctaHref = '/contact',
  dimness = 0.6,
}: ImmersiveBannerProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <div ref={ref} className='relative w-full h-[55vh] md:h-[65vh] overflow-hidden'>
      {/* Parallax image */}
      <motion.div
        style={{ y: bgY }}
        className='absolute inset-x-0 -top-[10%] -bottom-[10%]'
      >
        <img
          src={imageSrc}
          alt=''
          className='w-full h-full object-cover'
          draggable={false}
        />
      </motion.div>

      {/* Overlays */}
      <div
        className='absolute inset-0'
        style={{ background: `rgba(0,0,0,${dimness})` }}
      />
      <div
        className='absolute inset-0 pointer-events-none'
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(245,158,11,0.1) 0%, transparent 65%)',
        }}
      />
      <div className='absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none' />
      <div className='absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-zinc-950 to-transparent pointer-events-none' />

      {/* Content */}
      <motion.div
        className='relative z-10 h-full flex flex-col items-center justify-center text-center px-6 gap-5'
        initial='hidden'
        whileInView='show'
        viewport={{ once: true }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
      >
        {subheading && (
          <motion.p
            className='text-xs uppercase tracking-[0.3em] text-amber-400 font-semibold'
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
          >
            {subheading}
          </motion.p>
        )}

        <motion.h2
          className='font-oswald font-bold uppercase text-white text-4xl sm:text-6xl lg:text-7xl leading-none max-w-4xl'
          variants={{
            hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
            show: {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          {heading}
        </motion.h2>

        {ctaText && (
          <motion.button
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.1 } },
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => router.push(ctaHref)}
            className='mt-2 px-9 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-sm uppercase tracking-widest hover:from-amber-400 hover:to-orange-400 shadow-xl shadow-amber-500/20 transition-all duration-300 cursor-pointer'
          >
            {ctaText}
          </motion.button>
        )}
      </motion.div>
    </div>
  )
}

export default ImmersiveBanner
