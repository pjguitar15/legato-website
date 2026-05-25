'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

const PremiumCTASection = ({
  headline,
  subheadline,
  buttonText,
  buttonAction,
}: {
  headline: string
  subheadline: string
  buttonText: string
  buttonAction?: () => void
}) => {
  const router = useRouter()

  return (
    <section className='w-full'>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className='overflow-hidden relative p-16 text-center'
      >
        {/* Background image */}
        <div className='absolute inset-0'>
          <img
            className='w-full h-full object-cover object-center'
            src='/backgrounds/cta-bg.jpg'
            alt=''
          />
          <div className='absolute inset-0 bg-black/75' />
        </div>

        {/* Spotlight overlay */}
        <div
          className='spotlight-pulse absolute inset-0 pointer-events-none'
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(245,158,11,0.12) 0%, transparent 70%)',
          }}
        />

        {/* Top + bottom amber border lines */}
        <div className='absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent' />
        <div className='absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent' />

        <div className='relative z-10'>
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-4'
          >
            Let&apos;s Make it Happen
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='font-oswald text-3xl lg:text-5xl font-bold text-white mb-6 leading-tight uppercase'
          >
            {headline}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='lg:text-lg text-white/65 mb-10 max-w-2xl mx-auto leading-relaxed'
          >
            {subheadline}
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              if (buttonAction) buttonAction()
              else router.push('/contact')
            }}
            className='px-10 lg:px-14 py-3.5 lg:py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-sm uppercase tracking-widest hover:from-amber-400 hover:to-orange-400 hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-300 cursor-pointer'
          >
            {buttonText}
          </motion.button>
        </div>
      </motion.div>
    </section>
  )
}

export default PremiumCTASection
