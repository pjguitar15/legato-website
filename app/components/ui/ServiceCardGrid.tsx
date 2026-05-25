import Image from 'next/image'
import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import Link from 'next/link'

interface ServiceCard {
  title: string
  description: string
  imageSrc: string
  icon?: ReactNode
  features?: string[]
  href: string
}

const ServiceCard = ({ card }: { card: ServiceCard }) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className='group overflow-hidden bg-zinc-900 border border-white/8 hover:border-amber-400/40 transition-all duration-300 cursor-pointer'
    >
      {/* Image */}
      <div className='relative h-64 overflow-hidden'>
        <Image
          src={card.imageSrc}
          alt={card.title}
          width={400}
          height={300}
          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent' />
        {/* Amber glow on hover */}
        <div className='absolute inset-0 bg-gradient-to-t from-amber-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
        {card.icon && (
          <div className='absolute top-4 right-4 w-9 h-9 bg-black/50 backdrop-blur-sm flex items-center justify-center text-amber-400 text-xl border border-amber-400/20 group-hover:border-amber-400/60 transition-colors duration-300'>
            {card.icon}
          </div>
        )}
      </div>

      {/* Content */}
      <div className='p-6'>
        <h3 className='font-oswald text-xl font-bold uppercase text-white mb-3 group-hover:text-amber-400 transition-colors duration-300'>
          {card.title}
        </h3>
        <p className='text-white/55 text-sm leading-relaxed mb-5'>
          {card.description}
        </p>

        {card.features && (
          <ul className='space-y-1.5 mb-6'>
            {card.features.map((feature, idx) => (
              <li
                key={idx}
                className='flex items-center gap-2.5 text-sm text-white/60'
              >
                <span className='w-1 h-1 bg-amber-400 rounded-full flex-shrink-0' />
                {feature}
              </li>
            ))}
          </ul>
        )}

        <Link
          href={card.href}
          className='block w-full py-2.5 text-center text-sm font-semibold uppercase tracking-widest text-amber-400 border border-amber-400/25 hover:border-amber-400/70 hover:bg-amber-400/8 transition-all duration-300'
        >
          Learn More
        </Link>
      </div>
    </motion.div>
  )
}

const ServiceCardGrid = ({ cards }: { cards: ServiceCard[] }) => {
  return (
    <section className='max-w-7xl mx-auto px-6 py-20'>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <ServiceCard card={card} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default ServiceCardGrid
