'use client'

import { motion } from 'framer-motion'

const stats = [
  { value: '150+', label: 'Events Delivered', sub: 'across Cavite & beyond' },
  { value: '13', label: 'Package Types', sub: 'for any event size' },
  { value: '22+', label: 'Regular Clients', sub: 'corps, schools & churches' },
  { value: '5★', label: 'Rated Service', sub: 'reliability you can trust' },
]

const StatsBar = () => {
  return (
    <section className='w-full bg-zinc-900/50 border-y border-white/6'>
      <div className='max-w-6xl mx-auto px-6 py-12'>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/6'>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className='bg-zinc-950 flex flex-col items-center justify-center text-center py-10 px-4 gap-1.5'
            >
              <span className='font-oswald text-4xl lg:text-5xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent'>
                {stat.value}
              </span>
              <span className='text-white font-semibold text-sm uppercase tracking-wide'>
                {stat.label}
              </span>
              <span className='text-zinc-500 text-xs'>{stat.sub}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsBar
