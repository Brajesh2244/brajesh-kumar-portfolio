import { internshipsList } from '../data/portfolioData'

function InternshipCard({ intern, index }) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 150}
      className="bg-black/30 backdrop-blur-xl border border-white/15 rounded-3xl p-7 sm:p-10 shadow-2xl hover:border-white/30 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Top Row: Duration & Type Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-white/80 text-xs sm:text-sm tracking-wide bg-white/10 px-3.5 py-1 rounded-full border border-white/10 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {intern.duration}
          </span>
          <span className="px-3 py-1 rounded-full bg-white text-black text-xs font-black uppercase tracking-wider shadow-sm">
            {intern.type || 'Internship'}
          </span>
        </div>

        {/* Role & Organization */}
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mt-6 tracking-tight">
          {intern.role}
        </h3>
        <p className="text-red-200 text-sm sm:text-base font-bold tracking-wider mt-2 flex items-center gap-2 uppercase">
          <span>{intern.organization}</span>
          {intern.location && (
            <>
              <span className="text-white/40">•</span>
              <span className="text-white/70 normal-case font-normal text-xs sm:text-sm">{intern.location}</span>
            </>
          )}
        </p>

        {/* Key Responsibilities & Achievements */}
        {intern.skills && intern.skills.length > 0 && (
          <div className="mt-7">
            <span className="text-xs uppercase tracking-wider text-white/80 font-bold block mb-3 font-mono">
              Key Contributions & Technical Scope:
            </span>
            <ul className="space-y-3">
              {intern.skills.map((skill, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 shrink-0 shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                  <span className="text-xs sm:text-sm text-white/90 leading-relaxed">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Technologies Row */}
      {intern.tech && intern.tech.length > 0 && (
        <div className="border-t border-white/15 pt-6 mt-8">
          <span className="text-xs uppercase tracking-wider text-white/70 font-mono block mb-3">
            Core Technologies & Tools:
          </span>
          <div className="flex flex-wrap gap-2 sm:gap-2.5">
            {intern.tech.map((t, idx) => (
              <span
                key={idx}
                className="text-xs font-mono px-3 py-1.5 bg-black/40 hover:bg-black/60 rounded-lg border border-white/15 text-white/95 font-medium transition-colors shadow-sm"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Internships() {
  if (!internshipsList || internshipsList.length === 0) {
    return null
  }

  const isSingle = internshipsList.length === 1

  return (
    <section id="experience" className="bg-[#ff2a2a] pt-24 pb-32 px-6 md:px-12 relative overflow-hidden">
      {/* Torn-paper divider at top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10 pointer-events-none rotate-180 -translate-y-[1px]">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-12 md:h-20 fill-[#0a0a0a]"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      {/* Decorative Star */}
      <svg
        className="absolute bottom-12 left-8 w-10 h-10 fill-black opacity-20 animate-pulse pointer-events-none"
        viewBox="0 0 24 24"
      >
        <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
      </svg>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-4xl md:text-5xl font-black text-black uppercase tracking-tight">
            Work Experience
          </h2>
          <p className="text-red-100 text-sm md:text-base mt-3 leading-relaxed">
            Hands-on professional training and full-stack software development experience.
          </p>
        </div>

        {/* Content Container (Centered if single item, responsive grid if multiple) */}
        <div className={isSingle ? 'max-w-3xl mx-auto' : 'grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8'}>
          {internshipsList.map((intern, index) => (
            <InternshipCard key={index} intern={intern} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
