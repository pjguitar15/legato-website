'use client'

import { motion } from 'framer-motion'

const brands = [
  { name: 'RCF', logo: '/sections/about/logos/rcf.png', role: 'Main Speakers' },
  { name: 'Allen & Heath', logo: '/sections/about/logos/allenheath.png', role: 'Digital Mixers' },
  { name: 'QSC', logo: '/sections/about/logos/qsc.png', role: 'Amplifiers' },
  { name: 'Pearl', logo: '/sections/about/logos/pearl.png', role: 'Drum Kits' },
  { name: 'Laney', logo: '/sections/about/logos/laney.png', role: 'Guitar & Bass Amps' },
]

const highlights = [
  {
    label: 'Front of House',
    items: ['RCF ART 745-A mains', 'Subwoofers for large venues', 'Crystal-clear output at any volume'],
  },
  {
    label: 'Digital Mixing',
    items: ['Allen & Heath SQ5', 'Multi-track recording ready', 'Scene recall for complex programs'],
  },
  {
    label: 'Wireless Systems',
    items: ['Mipro ACT 311B', 'Stable RF in crowded venues', 'Backup mics always on standby'],
  },
  {
    label: 'Stage Lighting',
    items: ['Front wash (amber/white)', 'Moving & effect lights', 'Backdrops and dancefloor rigs'],
  },
]

const EquipmentShowcase = () => {
  return (
    <section className='w-full bg-zinc-950 py-24 px-6 relative overflow-hidden'>
      {/* Subtle side gradient */}
      <div
        className='absolute right-0 top-0 bottom-0 w-1/3 pointer-events-none'
        style={{ background: 'linear-gradient(to left, rgba(245,158,11,0.04), transparent)' }}
      />

      <div className='max-w-7xl mx-auto relative z-10 flex flex-col gap-16'>
        {/* Header */}
        <motion.div
          className='text-center'
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>
            The Gear Behind the Experience
          </p>
          <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white'>
            Professional-Grade Equipment
          </h2>
          <p className='text-zinc-500 text-sm max-w-xl mx-auto mt-4 leading-relaxed'>
            We invest in mid-to-high quality gear because your event deserves zero dropouts and zero muddy mixes.
          </p>
        </motion.div>

        {/* Brand logos row */}
        <motion.div
          className='flex flex-wrap justify-center items-center gap-8 md:gap-14'
          initial='hidden'
          whileInView='show'
          viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          {brands.map((brand, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
              }}
              className='flex flex-col items-center gap-2 group'
            >
              <div className='h-10 opacity-40 grayscale group-hover:opacity-80 group-hover:grayscale-0 transition-all duration-400'>
                <img src={brand.logo} alt={brand.name} className='h-full object-contain' />
              </div>
              <span className='text-[10px] uppercase tracking-widest text-zinc-600 group-hover:text-amber-400 transition-colors duration-300'>
                {brand.role}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Equipment highlights grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5'>
          {highlights.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className='bg-zinc-950 p-7 group hover:bg-zinc-900/60 transition-colors duration-300'
            >
              <div className='flex items-center gap-2 mb-5'>
                <div className='w-1 h-5 bg-gradient-to-b from-amber-400 to-orange-500' />
                <h4 className='font-oswald text-base font-bold uppercase text-white tracking-wide'>
                  {section.label}
                </h4>
              </div>
              <ul className='flex flex-col gap-2.5'>
                {section.items.map((item, j) => (
                  <li key={j} className='flex items-start gap-2 text-xs text-zinc-500 group-hover:text-zinc-400 transition-colors duration-300'>
                    <span className='mt-1.5 w-1 h-1 bg-amber-400/60 rounded-full flex-shrink-0' />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Feature image strip */}
        <motion.div
          className='relative h-56 sm:h-72 overflow-hidden'
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img
            src='/who-we-are/what-we-do-1.jpg'
            alt='Equipment setup at a live event'
            className='w-full h-full object-cover object-center'
          />
          <div className='absolute inset-0 bg-gradient-to-r from-zinc-950/80 via-transparent to-zinc-950/80' />
          <div className='absolute inset-0 bg-gradient-to-t from-zinc-950/70 to-transparent' />
          <div className='absolute bottom-6 left-8'>
            <p className='font-oswald text-xl lg:text-2xl font-bold uppercase text-white'>
              Set up. Sound check. Deliver.
            </p>
            <p className='text-xs text-amber-400 mt-1 uppercase tracking-widest'>— The Legato Way</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default EquipmentShowcase
