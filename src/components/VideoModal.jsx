import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function VideoModal({ url, title, onClose }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    // Lock background scrolling
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Focus close button
    if (closeBtnRef.current) {
      closeBtnRef.current.focus()
    }

    // Escape key listener
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  if (!url) return null

  // Extract YouTube ID or Google Drive ID
  const ytMatch = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([a-zA-Z0-9_-]{11})/,
  )
  const ytId = ytMatch ? ytMatch[1] : null
  const isShorts = url.includes('/shorts/')

  const driveMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
  const driveId = driveMatch ? driveMatch[1] : null

  const embedSrc = ytId
    ? `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1`
    : driveId
    ? `https://drive.google.com/file/d/${driveId}/preview`
    : url

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 cursor-pointer"
      >
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full ${
            isShorts ? 'max-w-sm aspect-[9/16]' : 'max-w-5xl aspect-video'
          } rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black cursor-default`}
        >
          {/* Close Button */}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#ff2a2a] text-white flex items-center justify-center backdrop-blur-md transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <svg
              className="w-5 h-5 fill-none stroke-current"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Video Player */}
          <iframe
            src={embedSrc}
            title={title || 'Project video'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
