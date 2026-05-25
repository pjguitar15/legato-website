'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import ImagePlaceholder from '../ui/ImagePlaceholder'

type Cell = {
  type: 'image' | 'placeholder'
  src?: string
  label: string
  caption?: string
  span?: string
}

const cells: Cell[] = [
  {
    type: 'image',
    src: '/who-we-are/who-we-are-1.jpg',
    label: 'Live event setup',
    caption: 'Corporate Production',
    span: 'col-span-2 row-span-2',
  },
  {
    type: 'image',
    src: '/who-we-are/what-we-do-1.jpg',
    label: 'Audio setup',
    caption: 'FOH & Mixing',
  },
  {
    type: 'image',
    src: '/event-types/simple-wedding.jpg',
    label: 'Wedding setup',
    caption: 'Simple Wedding',
  },
  {
    type: 'image',
    src: '/who-we-are/who-we-are-2.jpg',
    label: 'Band performance',
    caption: 'Full Band Rental',
  },
  {
    type: 'image',
    src: '/who-we-are/what-we-do-2.jpg',
    label: 'Lighting rig',
    caption: 'Stage Lighting',
  },
  {
    type: 'placeholder',
    label: 'Your event photo here',
    caption: 'Upcoming Event',
  },
  {
    type: 'image',
    src: '/packages-sample-images/school-full-band/school-full-band-1.jpg',
    label: 'School outdoor event',
    caption: 'Outdoor Setup',
    span: 'col-span-2',
  },
  {
    type: 'image',
    src: '/who-we-are/who-we-are-3.jpg',
    label: 'Church anniversary',
    caption: 'Church Event',
  },
  {
    type: 'placeholder',
    label: 'Gymnasium show photo',
    caption: 'Gymnasium Event',
  },
  {
    type: 'image',
    src: '/who-we-are/what-we-do-3.jpg',
    label: 'Cozy indoor gig',
    caption: 'Cozy / Indoor',
  },
  {
    type: 'image',
    src: '/who-we-are/what-we-do-4.jpg',
    label: 'Wireless mic and desk',
    caption: 'Backline & Mics',
  },
  {
    type: 'placeholder',
    label: 'LED wall event photo',
    caption: 'LED Wall Setup',
  },
]

const GalleryCell = ({ cell, index }: { cell: Cell; index: number }) => {
  return (
    <motion.div
      className={`relative overflow-hidden group min-h-[180px] ${cell.span ?? ''}`}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      {cell.type === 'image' && cell.src ? (
        <>
          <img
            src={cell.src}
            alt={cell.label}
            className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 absolute inset-0'
          />
          <div className='absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500' />
          <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent' />
        </>
      ) : (
        <ImagePlaceholder
          label={cell.label}
          className='absolute inset-0 w-full h-full'
        />
      )}

      {/* Caption */}
      <div className='absolute bottom-0 left-0 right-0 p-4 z-10 translate-y-1 group-hover:translate-y-0 transition-transform duration-300'>
        <span className='text-[10px] uppercase tracking-widest text-amber-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
          {cell.caption}
        </span>
      </div>
    </motion.div>
  )
}

const PortfolioGallery = () => {
  return (
    <section className='w-full bg-black py-24 px-6'>
      <div className='max-w-7xl mx-auto flex flex-col gap-12'>
        {/* Header */}
        <motion.div
          className='flex flex-col md:flex-row md:items-end justify-between gap-4'
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>
              Our Portfolio
            </p>
            <h2 className='font-oswald text-3xl lg:text-5xl font-bold uppercase text-white leading-tight'>
              Events We&apos;ve<br className='hidden md:block' /> Powered
            </h2>
          </div>
          <Link
            href='/portfolio'
            className='self-start md:self-end inline-flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-400 hover:text-amber-400 transition-colors duration-300 border-b border-zinc-700 hover:border-amber-400 pb-0.5'
          >
            View Full Portfolio
            <svg width='12' height='12' viewBox='0 0 12 12' fill='none'>
              <path d='M2 6h8M7 3l3 3-3 3' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/>
            </svg>
          </Link>
        </motion.div>

        {/* Grid */}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-2 auto-rows-[180px]'>
          {cells.map((cell, i) => (
            <GalleryCell key={i} cell={cell} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PortfolioGallery
