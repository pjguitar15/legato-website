'use client'

import React from 'react'
import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

const CompaniesThatBooked = () => {
  const clients = [
    { id: 16, img: '/clients/meta.jpg', title: 'Facebook Meta' },
    { id: 11, img: '/clients/mict.jpg', title: 'Manila International Container Terminal' },
    { id: 17, img: '/clients/tcl.png', title: 'TCL Corporation' },
    { id: 1, img: '/clients/the-feast.jpg', title: 'The Feast Dasmarinas' },
    { id: 5, img: '/clients/mpic.png', title: 'Metro Pacific Investments' },
    { id: 3, img: '/clients/taskus.png', title: 'TaskUs Molino' },
    { id: 4, img: '/clients/controtek.jpg', title: 'Controtek Alabang' },
    { id: 22, img: '/clients/perii.png', title: 'PERI Asia Philippines' },
    { id: 12, img: '/clients/nu.png', title: 'NU Dasma' },
    { id: 15, img: '/clients/wakorepco.png', title: 'Wakorepco Corporation' },
    { id: 18, img: '/clients/stoneworks.jpg', title: 'Stoneworks Corporation' },
    { id: 2, img: '/clients/jil.jpg', title: 'Jesus Is Lord Belleview' },
    { id: 6, img: '/clients/cvsu.png', title: 'CvSU Main Campus' },
    { id: 7, img: '/clients/lpucavite.png', title: 'LPU Cavite' },
    { id: 8, img: '/clients/ngis.png', title: 'New Generation International School' },
    { id: 9, img: '/clients/musikeros.jpg', title: 'CvSU Musikeros' },
    { id: 10, img: '/clients/ffwpu.jpg', title: 'FFWPU Philippines' },
    { id: 13, img: '/clients/h&h.jpg', title: 'H&H Real Estate Marketing' },
    { id: 14, img: '/clients/unida.png', title: 'Unida Christian Colleges' },
    { id: 19, img: '/clients/timd.jpg', title: 'Tongilmoodo' },
    { id: 20, img: '/clients/iaysp.jpg', title: 'IAYSP' },
    { id: 21, img: '/clients/tita.jpg', title: "Tita Aida's Kusina" },
  ]

  return (
    <div className='w-full bg-zinc-950 border-y border-white/5 py-20 px-6'>
      <div className='max-w-6xl mx-auto flex flex-col gap-10'>
        <motion.div
          className='text-center'
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3'>
            Trusted By
          </p>
          <h2 className='font-oswald text-2xl lg:text-3xl font-bold uppercase text-white'>
            Companies That Have Booked Legato
          </h2>
        </motion.div>

        <motion.div
          className='flex flex-row gap-10 justify-center items-center flex-wrap'
          variants={containerVariants}
          initial='hidden'
          whileInView='show'
          viewport={{ once: true }}
        >
          {clients.map((client) => (
            <Client key={client.id} img={client.img} title={client.title} />
          ))}
        </motion.div>
      </div>
    </div>
  )
}

const Client = ({ img, title }: { img: string; title: string }) => {
  return (
    <motion.div
      variants={itemVariants}
      className='flex flex-col gap-2 justify-start items-center group'
    >
      <div className='h-16 rounded overflow-hidden opacity-70 group-hover:opacity-100 transition-opacity duration-300 filter grayscale group-hover:grayscale-0'>
        <img className='h-full object-contain' src={img} alt={title} />
      </div>
      <p className='text-zinc-600 text-[10px] max-w-28 text-center group-hover:text-zinc-400 transition-colors duration-300'>
        {title}
      </p>
    </motion.div>
  )
}

export default CompaniesThatBooked
