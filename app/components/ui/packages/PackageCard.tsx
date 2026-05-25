'use client'

import { IoCheckmarkOutline } from 'react-icons/io5'
import { motion } from 'framer-motion'
import { coverImages, EventTypes } from '@/constants/eventTypes'

type PackageType = {
  name: string
  price: string
  features: string[]
  id: number
  handleClick: (packageId: number) => void
  eventType: EventTypes
}

const PackageCard = ({
  name,
  price,
  features,
  id,
  handleClick,
  eventType,
}: PackageType) => {
  const coverImage = coverImages[eventType]

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.99 }}
      className='border border-white/8 bg-zinc-900 flex flex-col overflow-hidden group hover:border-amber-400/30 transition-colors duration-300'
    >
      {/* Price header */}
      <div className='relative flex flex-col gap-2 text-center py-10 overflow-hidden'>
        <img
          src={coverImage}
          alt=''
          className='absolute inset-0 w-full h-full object-cover brightness-[0.25] group-hover:brightness-[0.3] transition-all duration-500'
        />
        {/* Amber glow overlay */}
        <div
          className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none'
          style={{ background: 'radial-gradient(ellipse at center, rgba(245,158,11,0.08) 0%, transparent 70%)' }}
        />
        <div className='relative z-10 flex flex-col items-center gap-1'>
          <p className='text-xs uppercase tracking-widest text-amber-400 font-semibold'>{name}</p>
          <h3 className='font-oswald text-4xl font-bold text-white'>
            ₱{Number(price).toLocaleString()}
          </h3>
          <p className='text-[10px] text-zinc-500 uppercase tracking-wider'>per event</p>
        </div>
      </div>

      {/* Features */}
      <div className='px-7 py-6 flex flex-col gap-4 grow'>
        <ul className='flex flex-col gap-2.5'>
          {features.map((feature, index) => (
            <li key={index} className='flex items-start gap-2.5 text-sm'>
              <IoCheckmarkOutline size={14} className='text-amber-400 shrink-0 mt-0.5' />
              <span className='text-zinc-300 leading-snug'>{feature}</span>
            </li>
          ))}
        </ul>

        <div className='flex justify-center mt-auto pt-8'>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleClick(id)}
            className='w-full py-2.5 text-xs font-bold uppercase tracking-widest border border-amber-400/30 text-amber-400 hover:border-amber-400/70 hover:bg-amber-400/8 transition-all duration-300 cursor-pointer'
          >
            View Inclusions
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default PackageCard
