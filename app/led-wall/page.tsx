import { Metadata } from 'next'
import LedWallPage from '../components/pages/LedWallPage'

export const metadata: Metadata = {
  title: 'LED Wall Rental for Events | Legato Sounds & Lights',
  description:
    'Professional LED wall rental for corporate events, weddings, concerts, and church events in Cavite. Full HD modular panels, IMAG, branded content, and stage backdrops.',
}

export default function page() {
  return (
    <main>
      <LedWallPage />
    </main>
  )
}
