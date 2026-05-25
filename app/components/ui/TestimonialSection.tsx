import { motion } from 'framer-motion'

interface Testimonial {
  name: string
  role: string
  message: string
  image?: string
}

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => {
  return (
    <motion.div className='relative bg-zinc-900 border border-white/8 hover:border-amber-400/25 p-8 h-full transition-colors duration-300 group'>
      {/* Ambient glow on hover */}
      <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none'
        style={{ background: 'radial-gradient(ellipse at top left, rgba(245,158,11,0.06) 0%, transparent 60%)' }}
      />

      {/* Stars */}
      <div className='flex gap-0.5 mb-5'>
        {[...Array(5)].map((_, i) => (
          <span key={i} className='text-lg text-amber-400'>★</span>
        ))}
      </div>

      {/* Quote */}
      <p className='text-white/70 text-sm leading-relaxed mb-7 italic relative'>
        <span className='text-3xl text-amber-400/30 font-serif absolute -top-2 -left-1 leading-none'>&ldquo;</span>
        <span className='relative z-10 pl-4'>{testimonial.message}</span>
      </p>

      {/* Author */}
      <div className='flex items-center gap-3'>
        <div className='w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0'>
          <span className='text-sm font-bold text-black'>
            {testimonial.name.charAt(0)}
          </span>
        </div>
        <div>
          <h4 className='font-semibold text-white text-sm'>{testimonial.name}</h4>
          <p className='text-xs text-white/45 uppercase tracking-wider'>{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

const TestimonialSection = ({
  testimonials,
  title,
}: {
  testimonials: Testimonial[]
  title?: string
}) => {
  return (
    <section className='w-full py-28 px-6'>
      {title && (
        <div className='text-center mb-14'>
          <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>
            Social Proof
          </p>
          <h2 className='font-oswald text-2xl lg:text-4xl font-bold uppercase text-white'>
            {title}
          </h2>
        </div>
      )}
      <motion.div
        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto'
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12 },
          },
        }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
            }}
            className='self-stretch h-full'
          >
            <TestimonialCard testimonial={testimonial} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default TestimonialSection
