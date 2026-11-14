import { useState } from 'react'
import { motion } from 'framer-motion'
import QRCode from 'react-qr-code'
import stackImage from '../assets/about/profile.png'
import { aboutContent, personalInfo, socialLinks } from '../data/portfolioData'

export default function About() {
  const [flipped, setFlipped] = useState(false)

  return (
    <section id="about" className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative 4-point stars */}
      <svg
        className="absolute top-12 right-12 w-8 h-8 fill-black opacity-30 animate-pulse pointer-events-none"
        viewBox="0 0 24 24"
      >
        <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
      </svg>
      <svg
        className="absolute bottom-28 left-8 w-10 h-10 fill-black opacity-30 animate-pulse pointer-events-none"
        style={{ animationDelay: '1s' }}
        viewBox="0 0 24 24"
      >
        <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
      </svg>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        {/* Left: Animated Lanyard ID Badge / Flip Card */}
        <div className="md:w-[350px] shrink-0 w-full flex flex-col items-center">
          <motion.div
            initial={{ y: -300, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ type: 'spring', stiffness: 110, damping: 9, mass: 1.1 }}
            className="relative w-full flex flex-col items-center"
          >
            {/* Black Lanyard String */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-3 h-40 bg-black z-0" />

            {/* Clip Rectangle */}
            <div className="w-12 h-4 bg-gray-500 rounded-sm mb-1 z-10 shadow" />

            {/* Flip Card Button Wrapper */}
            <button
              type="button"
              onClick={() => setFlipped(!flipped)}
              aria-label="Flip ID card"
              className="relative w-full max-w-[280px] -rotate-3 hover:rotate-0 transition-transform duration-500 [perspective:1200px] focus:outline-none cursor-pointer z-10 text-left"
            >
              <div
                className="relative w-full aspect-[3/4] transition-transform duration-700 [transform-style:preserve-3d]"
                style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
              >
                {/* FRONT Face: ID Photo Badge */}
                <div className="absolute inset-0 [backface-visibility:hidden] w-full h-full bg-gray-900 rounded-2xl p-3 shadow-2xl flex flex-col items-center border border-white/10">
                  <div className="w-12 h-2 bg-black rounded-full mb-3" />
                  <img
                    src={stackImage}
                    alt="Brajesh Kumar — Java FullStack Developer, TAP Academy student"
                    className="w-full h-[calc(100%-20px)] rounded-xl object-cover object-top"
                  />
                </div>

                {/* BACK Face: Visiting Card */}
                <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] w-full h-full rounded-2xl bg-gradient-to-br from-[#141414] to-[#1f1f1f] shadow-2xl p-5 text-white flex flex-col justify-between border border-white/10 relative overflow-hidden">
                  {/* Top Red Bar */}
                  <div className="absolute top-0 left-0 w-full h-[6px] bg-[#ff2a2a]" />

                  {/* Header */}
                  <div>
                    <h3 className="text-xl font-black text-white tracking-tight">
                      {personalInfo.brandName}
                      <span className="text-[#ff2a2a]">.</span>
                    </h3>
                    <p className="text-xs uppercase tracking-widest text-red-400 mt-1 font-semibold">
                      {personalInfo.title}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="border-b border-white/10 my-2" />

                  {/* Contact Info Rows */}
                  <div className="space-y-2 text-xs text-white/85">
                    {personalInfo.emails?.primary && (
                      <a
                        href={`mailto:${personalInfo.emails.primary}`}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-2 hover:text-white transition-colors truncate"
                      >
                        <svg className="w-4 h-4 text-red-400 shrink-0 fill-none stroke-current" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span className="truncate">{personalInfo.emails.primary}</span>
                      </a>
                    )}

                    {personalInfo.phone && (
                      <a
                        href={`tel:${personalInfo.phone}`}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-2 hover:text-white transition-colors"
                      >
                        <svg className="w-4 h-4 text-red-400 shrink-0 fill-none stroke-current" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span>{personalInfo.phone}</span>
                      </a>
                    )}

                    {personalInfo.location && (
                      <div className="flex items-center gap-2 text-white/85">
                        <svg className="w-4 h-4 text-red-400 shrink-0 fill-none stroke-current" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{personalInfo.location}</span>
                      </div>
                    )}

                    <div className="flex items-center gap-4 pt-1">
                      {socialLinks.linkedin && (
                        <a
                          href={socialLinks.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs text-white/85 hover:text-red-400 underline flex items-center gap-1"
                        >
                          LinkedIn ↗
                        </a>
                      )}
                      {socialLinks.github && (
                        <a
                          href={socialLinks.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs text-white/85 hover:text-red-400 underline flex items-center gap-1"
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>

                  {/* QR Code */}
                  <div className="bg-white rounded-lg p-2 flex items-center gap-3 mt-auto shadow-md">
                    <QRCode
                      value={socialLinks.linkedin || (`mailto:${personalInfo.emails?.primary}`)}
                      size={68}
                    />
                    <span className="text-[10px] text-gray-700 font-mono font-medium leading-tight">
                      Scan to connect
                    </span>
                  </div>
                </div>
              </div>
            </button>

            {/* Flip Hint */}
            <p className="text-xs font-bold text-black/60 mt-4 text-center">
              Tap the card to flip ↻
            </p>
          </motion.div>
        </div>

        {/* Right: Bio Content */}
        <div data-aos="fade-left" className="flex-1">
          <h2 className="text-4xl md:text-5xl font-black text-black tracking-tight">
            {aboutContent.heading}
          </h2>
          <div
            className="text-lg font-bold leading-relaxed text-red-50 mt-6 space-y-4"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />
        </div>
      </div>

      {/* Torn Paper Divider along Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-12 md:h-20 fill-white"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  )
}
