const SectionIntro = ({
  title,
  description,
  eyebrow,
}: {
  title: string
  description: string
  eyebrow?: string
}) => {
  return (
    <section className='w-full bg-zinc-950 px-6'>
      <div className='flex flex-col gap-3 items-center text-center max-w-2xl mx-auto'>
        {eyebrow && (
          <p className='text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold'>
            {eyebrow}
          </p>
        )}
        <h6 className='font-oswald text-2xl lg:text-4xl font-bold uppercase text-white tracking-wide'>
          {title}
        </h6>
        <div className='w-12 h-0.5 bg-gradient-to-r from-amber-500 to-orange-500 mt-1' />
        <p className='text-xs lg:text-sm leading-6 text-zinc-500 max-w-xl mt-1'>
          {description}
        </p>
      </div>
    </section>
  )
}

export default SectionIntro
