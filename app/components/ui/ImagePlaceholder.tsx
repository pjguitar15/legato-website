const ImagePlaceholder = ({
  label = 'Photo coming soon',
  className = '',
}: {
  label?: string
  className?: string
}) => {
  return (
    <div className={`bg-zinc-800/60 border border-white/6 flex flex-col items-center justify-center gap-3 ${className}`}>
      <svg
        width='32'
        height='32'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1'
        strokeLinecap='round'
        strokeLinejoin='round'
        className='text-zinc-600'
      >
        <path d='M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z' />
        <circle cx='12' cy='13' r='4' />
      </svg>
      <span className='text-zinc-600 text-xs text-center px-4 leading-relaxed'>{label}</span>
    </div>
  )
}

export default ImagePlaceholder
