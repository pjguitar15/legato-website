'use client'

import { packages } from '@/constants/packages-data'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Header from '../full-band-page/Header'
import PackageModal from '../../ui/packages/PackageModal'
import PackageCard from '../../ui/packages/PackageCard'
import { AnimatePresence } from 'framer-motion'

const InclusionsContent = () => {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null)
  const schoolFullBandPackages = packages.find(
    (pkg) => pkg.category === 'restobar-band-setup',
  )

  const handleClick = (packageId: number) => setSelectedPackage(packageId)

  return (
    <>
      <Header hideButtons title='Full Band Packages' bgType='full-band-setup' />

      <AnimatePresence mode='wait'>
        {selectedPackage && (
          <PackageModal
            selectedPackage={selectedPackage}
            packages={schoolFullBandPackages?.packages}
            setSelectedPackage={setSelectedPackage}
          />
        )}
      </AnimatePresence>

      <section className='bg-zinc-950 text-white px-6 py-20'>
        <div className='max-w-7xl mx-auto flex flex-col gap-10'>
          {/* Section heading */}
          <motion.div
            className='text-center'
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>Choose Your Setup</p>
            <h2 className='font-oswald text-2xl lg:text-4xl font-bold uppercase text-white'>Full Band Package Inclusions</h2>
            <p className='text-zinc-500 text-sm max-w-lg mx-auto mt-3 leading-relaxed'>
              Click any package to see the full equipment list and request a quote.
            </p>
          </motion.div>

          {/* Package grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {schoolFullBandPackages?.packages.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <PackageCard
                  name={pkg.name}
                  price={pkg.price}
                  features={pkg.features}
                  id={pkg.id}
                  handleClick={handleClick}
                  eventType='full-band'
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default InclusionsContent
