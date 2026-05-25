import Link from 'next/link'
import { navLinks } from '@/app/constants/navLinks'
import { RiFacebookFill, RiYoutubeLine } from 'react-icons/ri'
import { BiLogoGmail } from 'react-icons/bi'

const Footer = () => {
  const socials = [
    {
      id: 1,
      icon: <RiFacebookFill />,
      href: 'https://www.facebook.com/legatosoundsandlightsrental',
      label: 'Facebook',
    },
    {
      id: 2,
      icon: <RiYoutubeLine />,
      href: 'https://www.youtube.com/@LegatoSoundsandLights',
      label: 'YouTube',
    },
    {
      id: 3,
      icon: <BiLogoGmail />,
      href: 'mailto:legatosoundsandlights@gmail.com',
      label: 'Email',
    },
  ]

  return (
    <footer className='w-full bg-black text-white'>
      {/* Amber top divider */}
      <div className='h-px w-full bg-gradient-to-r from-transparent via-amber-400/40 to-transparent' />

      <div className='flex flex-col max-w-7xl mx-auto gap-10 justify-center items-center py-14 px-6'>
        <div className='flex w-full flex-col lg:flex-row gap-12'>
          {/* Brand column */}
          <div className='w-full lg:w-1/4 flex flex-col gap-4'>
            <div className='w-36'>
              <img src='/legato-logo.png' alt='Legato Sounds & Lights' className='w-full' />
            </div>
            <p className='text-xs text-zinc-500 leading-relaxed max-w-52'>
              Professional sound, lighting &amp; event production services based in Cavite.
            </p>
            <div className='flex gap-2.5 mt-1'>
              {socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={social.label}
                  className='w-9 h-9 flex items-center justify-center border border-white/15 text-zinc-400 hover:border-amber-400/60 hover:text-amber-400 transition-all duration-300 text-base'
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div className='w-full lg:w-3/4 grid grid-cols-2 md:grid-cols-4 gap-8'>
            {navLinks.map((group) => (
              <div key={group.title}>
                <p className='text-xs font-bold tracking-[0.15em] uppercase text-amber-400 mb-4'>
                  {group.title}
                </p>
                <ul className='flex flex-col gap-2.5'>
                  {group.links.map((item) => (
                    <li key={item.path}>
                      <Link
                        href={item.path}
                        className='text-xs text-zinc-500 hover:text-white transition-colors duration-200'
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className='w-full h-px bg-white/6' />

        <p className='text-xs text-zinc-600 text-center'>
          © {new Date().getFullYear()} Legato Sounds &amp; Lights. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
