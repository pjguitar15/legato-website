'use client'

import { motion } from 'framer-motion'

const HeroWithImage = ({
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  ctaText,
  ctaAction,
  reverse = false,
}: {
  title: string
  subtitle?: string
  description: string
  imageSrc: string
  imageAlt: string
  ctaText?: string
  ctaAction?: () => void
  reverse?: boolean
}) => {
  return (
    <section className='overflow-x-hidden bg-zinc-950'>
      <div
        className={`
          grid grid-cols-1 lg:grid-cols-2 items-center
          lg:h-[75vh]
          ${reverse ? 'lg:flex-row-reverse' : ''}
        `}
      >
        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: reverse ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`
            flex flex-col gap-4 lg:gap-7
            px-8 lg:px-24 py-24 lg:py-0
            ${reverse ? 'lg:order-2' : 'lg:order-1'}
          `}
        >
          {subtitle && (
            <p className='text-xs uppercase tracking-[0.22em] text-amber-400 font-semibold flex items-center gap-2'>
              <span className='inline-block w-6 h-px bg-amber-400' />
              {subtitle}
            </p>
          )}

          <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white leading-tight'>
            {title}
          </h2>

          <p className='text-sm lg:text-base text-white/60 leading-relaxed'>
            {description}
          </p>

          {ctaText && (
            <div className='pt-2'>
              <button
                onClick={ctaAction}
                className='px-7 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-sm uppercase tracking-widest hover:from-amber-400 hover:to-orange-400 hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg shadow-amber-500/20'
              >
                {ctaText}
              </button>
            </div>
          )}
        </motion.div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: reverse ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className={`
            relative w-full h-[280px] sm:h-[380px] lg:h-full
            ${reverse ? 'lg:order-1' : 'lg:order-2'}
          `}
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            className='w-full h-full object-cover'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent' />
          {/* Amber accent line on the inner edge */}
          <div
            className={`absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-amber-400/40 to-transparent ${
              reverse ? 'right-0' : 'left-0'
            }`}
          />
        </motion.div>
      </div>
    </section>
  )
}

export default HeroWithImage
