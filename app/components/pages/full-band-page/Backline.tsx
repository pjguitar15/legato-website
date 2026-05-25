'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const backlineItems = [
  {
    name: 'Pearl Export Drum Kit',
    category: 'Drums',
    img: '/backline/pearl-drums.jpg',
    description:
      'A reliable, stage-ready kit delivering strong low-end punch and clear attack for live band performances. Known for its durability and consistent tone — ideal for gigs, corporate events, and full band setups where dependable drum sound is essential.',
    specs: [
      '5-piece kit (kick, snare, 2 toms, floor tom)',
      'Full hardware pack with drum rug',
      'Cymbals on request',
      'Tuned and ready before your call time',
    ],
    tag: 'Stage Ready',
  },
  {
    name: 'Laney LX120R Twin Guitar Amps',
    category: 'Guitar',
    img: '/backline/laney-amp.jpg',
    description:
      'Dual Laney LX120R Twin guitar amplifiers built for live performance — powerful clean headroom and versatile drive tones. These amps ensure excellent projection on stage, suitable for bands requiring solid, professional-grade guitar amplification.',
    specs: [
      '120W per channel (×2 units)',
      'Clean and drive channels',
      'Built-in reverb',
      'Mic\'d to FOH via DI or instrument mic',
    ],
    tag: 'Dual Setup',
  },
  {
    name: 'GK MB115 Bass Amplifier',
    category: 'Bass',
    img: '/backline/gk-bass-amp.jpg',
    description:
      'The GK MB115 delivers a tight, punchy low-end that anchors the band\'s overall sound. Reliable performance and balanced output make it the ideal choice for live events requiring clear and controlled bass presence.',
    specs: [
      '200W into 15" speaker',
      'Contour and boost controls',
      'DI feed to FOH included',
      'Compact for easy stage positioning',
    ],
    tag: 'Low-End Anchor',
  },
]

const BacklineItem = ({
  item,
  index,
}: {
  item: typeof backlineItems[0]
  index: number
}) => {
  const isReverse = index % 2 === 1

  return (
    <motion.div
      className={`grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/5`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Image */}
      <div className={`relative h-72 lg:h-[420px] overflow-hidden group ${isReverse ? 'lg:order-2' : 'lg:order-1'}`}>
        <img
          src={item.img}
          alt={item.name}
          className='absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent' />
        {/* Category badge */}
        <div className='absolute top-5 left-5'>
          <span className='text-[10px] uppercase tracking-widest text-black font-bold bg-amber-400 px-3 py-1'>
            {item.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className={`bg-zinc-950 p-8 lg:p-12 flex flex-col justify-center gap-6 ${isReverse ? 'lg:order-1' : 'lg:order-2'}`}>
        <div>
          <span className='text-[10px] uppercase tracking-[0.25em] text-amber-400 font-semibold'>{item.tag}</span>
          <h3 className='font-oswald text-2xl lg:text-3xl font-bold uppercase text-white mt-2 leading-tight'>
            {item.name}
          </h3>
        </div>

        <p className='text-sm text-zinc-400 leading-relaxed'>{item.description}</p>

        <div className='flex flex-col gap-2.5'>
          <p className='text-[10px] uppercase tracking-wider text-zinc-500 font-semibold mb-1'>Specs</p>
          {item.specs.map((spec, i) => (
            <div key={i} className='flex items-start gap-3'>
              <div className='w-1 h-1 bg-amber-400 rounded-full flex-shrink-0 mt-1.5' />
              <span className='text-xs text-zinc-300 leading-relaxed'>{spec}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

const BacklineNote = () => (
  <motion.div
    className='max-w-7xl mx-auto px-6 py-10'
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <div className='bg-zinc-900 border border-white/6 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5'>
      <div className='flex flex-col gap-1'>
        <p className='text-sm font-semibold text-white'>Need only the backline without the full sound system?</p>
        <p className='text-xs text-zinc-500'>We offer standalone backline rental — drums, amps, or the complete set.</p>
      </div>
      <Link
        href='/contact'
        className='flex-shrink-0 px-7 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-xs uppercase tracking-widest hover:from-amber-400 hover:to-orange-400 transition-all duration-300 text-center'
      >
        Get a Quote
      </Link>
    </div>
  </motion.div>
)

const Backline = () => (
  <div className='bg-zinc-950 text-white w-full'>
    {/* Header block */}
    <div className='max-w-7xl mx-auto px-6 pt-16 pb-10 text-center'>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>What We Bring</p>
        <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white'>Our Backline Equipment</h2>
        <p className='text-zinc-500 text-sm max-w-lg mx-auto mt-4 leading-relaxed'>
          Every piece is maintained, tested, and tuned before your event. No surprises on stage.
        </p>
      </motion.div>
    </div>

    {/* Equipment items */}
    <div className='flex flex-col gap-px'>
      {backlineItems.map((item, i) => (
        <BacklineItem key={i} item={item} index={i} />
      ))}
    </div>

    <BacklineNote />
  </div>
)

export default Backline
