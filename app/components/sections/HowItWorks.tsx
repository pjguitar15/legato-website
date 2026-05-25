'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

const steps = [
  {
    number: '01',
    icon: (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' />
      </svg>
    ),
    title: 'Send Your Details',
    description: 'Share your event date, venue, and type. The more we know, the better we can prepare.',
  },
  {
    number: '02',
    icon: (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <rect x='3' y='3' width='18' height='18' rx='2' />
        <path d='M3 9h18M9 21V9' />
      </svg>
    ),
    title: 'Get a Custom Quote',
    description: 'We review your needs and recommend the right package — no one-size-fits-all.',
  },
  {
    number: '03',
    icon: (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M22 11.08V12a10 10 0 1 1-5.93-9.14' />
        <polyline points='22 4 12 14.01 9 11.01' />
      </svg>
    ),
    title: 'Confirm & Reserve',
    description: 'Lock in your slot with a reservation. Final details coordinated a few days before.',
  },
  {
    number: '04',
    icon: (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' />
      </svg>
    ),
    title: 'We Deliver',
    description: 'Our crew arrives, sets up, and handles everything so you can focus on your event.',
  },
]

const HowItWorks = () => {
  const router = useRouter()

  return (
    <section className='w-full bg-black py-28 px-6 relative overflow-hidden'>
      {/* Background ambient glow */}
      <div
        className='absolute inset-0 pointer-events-none'
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(245,158,11,0.06) 0%, transparent 60%)',
        }}
      />

      <div className='max-w-6xl mx-auto relative z-10'>
        {/* Header */}
        <motion.div
          className='text-center mb-20'
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>
            Simple Process
          </p>
          <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white'>
            How It Works
          </h2>
          <p className='text-zinc-500 text-sm max-w-lg mx-auto mt-4 leading-relaxed'>
            Booking Legato is straightforward. Four steps from inquiry to event day.
          </p>
        </motion.div>

        {/* Steps */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5'>
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className='bg-zinc-950 p-8 flex flex-col gap-5 group hover:bg-zinc-900/70 transition-colors duration-300'
            >
              {/* Step number + icon */}
              <div className='flex items-start justify-between'>
                <div className='w-12 h-12 border border-amber-400/25 flex items-center justify-center text-amber-400 group-hover:border-amber-400/60 group-hover:bg-amber-400/6 transition-all duration-300'>
                  {step.icon}
                </div>
                <span className='font-oswald text-5xl font-bold text-white/6 group-hover:text-amber-400/15 transition-colors duration-300 leading-none'>
                  {step.number}
                </span>
              </div>

              {/* Content */}
              <div className='flex flex-col gap-2'>
                <h3 className='font-oswald text-lg font-bold uppercase text-white group-hover:text-amber-400 transition-colors duration-300'>
                  {step.title}
                </h3>
                <p className='text-xs text-zinc-500 leading-relaxed'>
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className='flex justify-center mt-12'
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <button
            onClick={() => router.push('/contact')}
            className='px-10 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-sm uppercase tracking-widest hover:from-amber-400 hover:to-orange-400 hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg shadow-amber-500/20'
          >
            Start Your Booking
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks
