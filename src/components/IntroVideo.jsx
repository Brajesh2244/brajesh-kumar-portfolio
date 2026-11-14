import { useState } from 'react'
import { motion } from 'framer-motion'
import { introVideo, personalInfo } from '../data/portfolioData'
import posterImg from '../assets/about/profile.png'

export default function IntroVideo() {
  const [isPlaying, setIsPlaying] = useState(false)

  if (!introVideo || !introVideo.youtubeUrl) {
    return null
  }

  const url = introVideo.youtubeUrl

  // Detect YouTube ID or Google Drive ID
  const ytMatch = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([a-zA-Z0-9_-]{11})/,
  )
  const ytId = ytMatch ? ytMatch[1] : null
  const isShorts = url.includes('/shorts/')

  const driveMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
  const driveId = driveMatch ? driveMatch[1] : null

  // Embed URL
  const embedSrc = ytId
    ? `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1`
    : driveId
    ? `https://drive.google.com/file/d/${driveId}/preview`
    : url

  const thumbnailSrc = ytId
    ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`
    : posterImg

  return (
    <section
      id="intro"
      className="bg-white pt-24 pb-28 px-6 md:px-12 relative overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(#80808018 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }}
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Badge Pill */}
        {introVideo.badge && (
          <span className="inline-block px-4 py-1.5 rounded-full bg-red-100 text-[#ff2a2a] text-xs font-bold uppercase tracking-wider mb-4">
            {introVideo.badge}
          </span>
        )}

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tight">
          {introVideo.heading}
        </h2>

        {/* Description */}
        {introVideo.description && (
          <p className="text-gray-500 max-w-xl mx-auto mt-3 text-sm md:text-base leading-relaxed">
            {introVideo.description}
          </p>
        )}

        {/* Animated Video Frame */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className={`mt-12 rounded-3xl overflow-hidden border-4 border-[#ff2a2a] shadow-[0_30px_80px_rgba(255,42,42,0.25)] bg-black relative w-full ${
            isShorts ? 'max-w-sm aspect-[9/16]' : 'max-w-4xl aspect-video'
          }`}
        >
          {isPlaying ? (
            <iframe
              src={embedSrc}
              title="Self-introduction video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <div
              className="relative w-full h-full cursor-pointer group"
              onClick={() => setIsPlaying(true)}
            >
              <img
                src={thumbnailSrc}
                alt={`${personalInfo.name} self-introduction video`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />

              {/* Centered Red Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  aria-label="Play introduction video"
                  className="w-20 h-20 rounded-full bg-[#ff2a2a] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform"
                >
                  <svg
                    className="w-8 h-8 fill-white translate-x-1"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {/* External Link */}
        <a
          href={introVideo.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 text-sm font-semibold text-gray-600 hover:text-[#ff2a2a] transition-colors inline-flex items-center gap-1"
        >
          Watch Video ↗
        </a>
      </div>
    </section>
  )
}
