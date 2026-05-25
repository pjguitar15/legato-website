'use client'

import React, { useEffect, useRef } from 'react'
import BrandLogo from './BrandLogo'
import DesktopNavLinks from './DesktopNavLinks'

type SubLink = {
  href: string
  label: string
}

export type NavItem = {
  label: string
  href: string
  current?: boolean
  sublinks?: SubLink[]
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', current: true },
  {
    label: 'Packages',
    href: '/sounds-and-lights',
    sublinks: [
      { href: '/sounds-and-lights/corporate-events', label: 'Corporate Events' },
      { href: '/sounds-and-lights/simple-wedding-setup', label: 'Simple Wedding Setup' },
      { href: '/sounds-and-lights/simple-corporate-setup', label: 'Simple Corporate' },
      { href: '/sounds-and-lights/restobar-band-setup', label: 'Indoor Setup' },
      { href: '/sounds-and-lights/school-full-band', label: 'Outdoor Setup' },
      { href: '/sounds-and-lights/church-anniversary', label: 'Church Anniversary' },
      { href: '/sounds-and-lights/cozy-cove-style', label: 'Cozy Cove Style' },
      { href: '/sounds-and-lights/gymnasium-events', label: 'Gymnasium Events' },
      { href: '/sounds-and-lights/barangay-gymnasium-events', label: 'Barangay Gymnasium Events' },
    ],
  },
  { label: 'Full Band Rental', href: '/full-band-setup' },
  { label: 'LED Wall', href: '/led-wall' },
  { label: 'About Legato', href: '/about-legato' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const profileRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    function onDocMouseDown(e: MouseEvent) {
      if (!profileRef.current) return
      // placeholder for future click-outside handling
    }
    document.addEventListener('mousedown', onDocMouseDown)
    return () => document.removeEventListener('mousedown', onDocMouseDown)
  }, [])

  return (
    <nav className='relative bg-black/90 backdrop-blur-md border-b border-white/6'>
      {/* Top amber accent line */}
      <div className='absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent' />

      <div className='sm:px-6 lg:px-8'>
        <div className='relative flex items-center justify-between'>
          <div className='flex flex-1 items-center justify-center sm:justify-start'>
            <BrandLogo />
          </div>

          <div className='hidden sm:flex sm:flex-1 sm:justify-end'>
            <DesktopNavLinks items={NAV_ITEMS} />
          </div>
        </div>
      </div>
    </nav>
  )
}
