import { useState, useRef } from 'react'
import { projects, socialLinks } from '../data/portfolioData'
import VideoModal from './VideoModal'

const previewVideos = import.meta.glob('../assets/projects/*-preview.mp4', {
  eager: true,
  import: 'default',
})

function GitHubIcon() {
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function ExternalLinkIcon() {
  return (
    <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  )
}

function ProjectCard({ project, aosDelay, onOpenVideo }) {
  const videoRef = useRef(null)
  const previewPath = `../assets/projects/${project.id}-preview.mp4`
  const previewClip = previewVideos[previewPath]

  // Extract YouTube ID if present
  const ytMatch = project.video?.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([a-zA-Z0-9_-]{11})/,
  )
  const ytId = ytMatch ? ytMatch[1] : null
  const hasVideo = Boolean(project.video)

  const handleMouseEnter = () => {
    if (window.matchMedia('(hover: hover)').matches && videoRef.current) {
      videoRef.current.play().catch(() => {})
      videoRef.current.style.opacity = '1'
    }
  }

  const handleMouseLeave = () => {
    if (window.matchMedia('(hover: hover)').matches && videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
      videoRef.current.style.opacity = '0'
    }
  }

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      className={`p-[1px] rounded-2xl transition-all duration-300 ${
        project.isFlagship
          ? 'bg-gradient-to-br from-red-500/50 via-white/10 to-red-500/30 hover:from-red-500/80 hover:to-red-500/50'
          : 'bg-white/10 hover:bg-white/20'
      }`}
    >
      <div className="rounded-2xl p-6 md:p-8 backdrop-blur-md bg-[#0f0f0f]/90 h-full flex flex-col justify-between">
        <div className={`flex flex-col ${hasVideo ? 'md:flex-row gap-8 items-start' : ''}`}>
          {/* Main Info */}
          <div className={hasVideo ? 'md:w-[58%] flex-1' : 'w-full'}>
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <span className="text-5xl font-black text-white/10 italic font-serif">
                  {project.number}
                </span>
                <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                  {project.title}
                </h3>
              </div>
              {project.badge && (
                <span className="shrink-0 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs uppercase tracking-widest font-semibold border border-red-500/20">
                  {project.badge}
                </span>
              )}
            </div>

            <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6">
              {project.description}
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techTags.map((tag, idx) => (
                <span
                  key={idx}
                  className="rounded-full text-xs font-bold px-3 py-1 bg-white/5 border border-white/10 text-white/80 hover:border-red-500/50 hover:text-red-400 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Video Window */}
          {hasVideo && (
            <div className="w-full md:w-[42%] mb-6 md:mb-0">
              <button
                type="button"
                onClick={() => onOpenVideo(project.video, project.title)}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                aria-label={`Play ${project.title} explanation video`}
                className="w-full aspect-video rounded-xl overflow-hidden border border-white/15 relative group cursor-pointer hover:border-red-500/50 transition-all block bg-black"
              >
                {/* Fallback Thumbnail */}
                <img
                  src={
                    ytId
                      ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`
                      : 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
                  }
                  alt={`${project.title} demo thumbnail`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />

                {/* Optional Silent Hover Preview Clip */}
                {previewClip && (
                  <video
                    ref={videoRef}
                    src={previewClip}
                    muted
                    loop
                    playsInline
                    preload="none"
                    className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300"
                  />
                )}

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[#ff2a2a] flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                      <svg className="w-4 h-4 fill-white translate-x-0.5" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-white">
                      Watch explanation
                    </span>
                  </div>
                </div>
              </button>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10 mt-auto">
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm flex items-center gap-2 border border-white/15 transition-colors"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
          )}

          {project.links?.demo ? (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#ff2a2a] hover:bg-red-600 text-white font-semibold text-sm flex items-center gap-2 shadow-lg transition-colors"
            >
              <span>Live Demo</span>
              <ExternalLinkIcon />
            </a>
          ) : (
            <span
              className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-white/40 font-semibold text-sm cursor-not-allowed"
            >
              Demo Coming Soon
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <section
      id="projects"
      className="bg-[#0a0a0a] pt-24 pb-32 px-6 md:px-12 relative overflow-hidden"
      style={{
        backgroundImage: `
          linear-gradient(to right, #8080800a 1px, transparent 1px),
          linear-gradient(to bottom, #8080800a 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-[#ff2a2a] text-xs font-bold uppercase tracking-wider mb-4">
            Featured Projects
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase">
            Work that speaks for itself
          </h2>
          <p className="text-white/60 text-sm md:text-base mt-4 leading-relaxed">
            Real-world full stack applications engineered with scalable backend architectures and dynamic user experiences.
          </p>
        </div>

        {/* Project Cards */}
        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              aosDelay={(index + 1) * 100}
              onOpenVideo={(url, title) => setActiveVideo({ url, title })}
            />
          ))}
        </div>

        {/* Explore GitHub CTA */}
        {socialLinks.github && (
          <div data-aos="fade-up" className="text-center mt-16">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:border-red-500/40 text-white font-semibold text-sm hover:bg-white/10 transition-all shadow-xl hover:scale-105"
            >
              <GitHubIcon />
              <span>Explore All My Repositories</span>
              <span className="text-[#ff2a2a]">→</span>
            </a>
          </div>
        )}
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <VideoModal
          url={activeVideo.url}
          title={activeVideo.title}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </section>
  )
}
