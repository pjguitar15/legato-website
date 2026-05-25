'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { NavItem } from './Navbar'
import { FiChevronDown } from 'react-icons/fi'

export default function DesktopNavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname()

  return (
    <div className='hidden sm:ml-6 sm:block'>
      <div className='flex items-center'>
        {items.map((item) => {
          const isActive =
            pathname === item.href ||
            pathname.startsWith(item.href + '/') ||
            item.sublinks?.some((sub) => pathname === sub.href)

          if (item.sublinks && item.sublinks.length > 0) {
            return (
              <div key={item.label} className='relative group'>
                <Link
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 px-5 py-6 text-sm font-medium transition-colors whitespace-nowrap relative ${
                    isActive
                      ? 'text-amber-400 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-amber-400'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  <FiChevronDown className='text-xs transition-transform duration-200 group-hover:rotate-180' />
                </Link>

                {/* Dropdown */}
                <div className='absolute left-0 top-full z-50 hidden min-w-[220px] bg-zinc-950/95 backdrop-blur-md border border-white/8 shadow-2xl shadow-black/50 group-hover:block'>
                  <div className='h-0.5 w-full bg-gradient-to-r from-amber-500/60 to-orange-500/60' />
                  {item.sublinks.map((sub) => {
                    const isSubActive = pathname === sub.href
                    return (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className={`block px-5 py-3 text-sm transition-colors ${
                          isSubActive
                            ? 'text-amber-400 bg-white/5'
                            : 'text-zinc-400 hover:text-white hover:bg-white/4'
                        }`}
                      >
                        {sub.label}
                      </Link>
                    )
                  })}
                </div>
              </div>
            )
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex items-center px-5 py-6 text-sm font-medium transition-colors whitespace-nowrap relative ${
                isActive
                  ? 'text-amber-400 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-amber-400'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
