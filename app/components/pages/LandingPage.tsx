'use client'

import MarqueeLogos from '../sections/MarqueeLogos'
import { motion } from 'framer-motion'
import SectionIntro from '../ui/SectionIntro'
import ServiceCardGrid from '../ui/ServiceCardGrid'
import { MdGraphicEq, MdLightbulb, MdMusicNote } from 'react-icons/md'
import TestimonialSection from '../ui/TestimonialSection'
import { useRouter } from 'next/navigation'
import CompaniesThatBooked from '../sections/CompaniesThatBooked'
import VideoBackground from '../ui/VideoBackground'
import StatsBar from '../sections/StatsBar'
import EventTypesGrid from '../sections/EventTypesGrid'
import HowItWorks from '../sections/HowItWorks'
import PortfolioGallery from '../sections/PortfolioGallery'
import ImmersiveBanner from '../sections/ImmersiveBanner'
import FounderSection from '../sections/FounderSection'

const testimonials = [
  {
    name: 'Karl Darren De Sosa',
    role: 'Client',
    message:
      'Highly recommended ang Legato, madaling kausap at high quality ang binibigay nilang Sound plus magaganda rin ang Gamit. God Bless Legato more client pa',
  },
  {
    name: 'Jesus Is Lord Belleview',
    role: 'Church',
    message:
      'HIGHLY RECOMMENDED! 💯 Sobrang approachable and sobrang Professional! 🔥  God Bless Legato Team! 🙏',
  },
  {
    name: 'John Wils',
    role: 'Client',
    message:
      'Very Professional, Good quality audio at affordable price very responsive din! 💯 recommended!',
  },
]

const serviceCards = [
  {
    title: 'Sounds & Lights',
    description:
      'Complete audio and lighting solutions for any event size, from intimate gatherings to large-scale productions.',
    imageSrc: '/event-types/corporate.jpg',
    icon: <MdMusicNote />,
    features: ['Crystal Clear Audio', 'Professional Mics', 'Stage Lighting', 'Real-time Mixing'],
    href: '/sounds-and-lights',
  },
  {
    title: 'Full Band Rental',
    description:
      'Complete backline and equipment rental for live bands. Everything from drums to keyboards and amplifiers.',
    imageSrc: '/backgrounds/full-band-background.jpg',
    icon: <MdGraphicEq />,
    features: ['Drum Kits', 'Amplifiers', 'Keyboards', 'Wireless Systems'],
    href: '/full-band-setup/backline',
  },
  {
    title: 'LED Wall',
    description:
      'Stunning visual effects with professional LED walls and dynamic lighting to elevate your event atmosphere.',
    imageSrc: '/backgrounds/led-wall.jpg',
    icon: <MdLightbulb />,
    features: ['LED Walls', 'Moving Lights', 'Stage Wash', 'Effect Lighting'],
    href: '/led-wall',
  },
]

const LandingPage = () => {
  const router = useRouter()

  return (
    <div className='flex flex-col bg-zinc-950'>

      {/* Hero */}
      <VideoBackground forHero />

      {/* Stats */}
      <StatsBar />

      {/* Brand marquee */}
      <div className='w-full bg-black py-5'>
        <MarqueeLogos />
      </div>

      {/* Services */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className='pt-16'
      >
        <SectionIntro
          eyebrow='What We Offer'
          title='Our Services'
          description='From intimate gatherings to large-scale events, comprehensive sound and lighting solutions tailored to your needs.'
        />
      </motion.div>
      <ServiceCardGrid cards={serviceCards} />

      {/* Event types bento */}
      <EventTypesGrid />

      {/* Immersive banner */}
      <ImmersiveBanner
        imageSrc='/backgrounds/stage.webp'
        subheading='Built for Live Events'
        heading='The Stage is Yours. We Handle the Rest.'
        ctaText='See Our Packages'
        ctaHref='/sounds-and-lights'
        dimness={0.55}
      />

      {/* Portfolio grid */}
      <PortfolioGallery />

      {/* Founder */}
      <FounderSection />

      {/* How it works */}
      <HowItWorks />

      {/* Client logos */}
      <CompaniesThatBooked />

      {/* Testimonials */}
      <TestimonialSection testimonials={testimonials} title='What Our Clients Say' />

    </div>
  )
}

export default LandingPage
