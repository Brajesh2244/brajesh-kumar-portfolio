import { leadershipList } from '../data/portfolioData'

function LeadershipItem({ item, index }) {
  const isEven = index % 2 === 0

  return (
    <div className="relative flex flex-col md:flex-row items-center justify-between mb-12 last:mb-0 w-full">
      {/* Red Glowing Timeline Dot */}
      <div className="w-4 h-4 rounded-full bg-[#ff2a2a] shadow-[0_0_12px_#ff2a2a] border-2 border-black absolute left-4 md:left-1/2 -translate-x-1/2 top-6 z-10" />

      {/* Left Column (Card on Even, Spacer on Odd) */}
      <div
        className={`w-full md:w-[45%] pl-12 md:pl-0 ${
          isEven ? 'md:text-right' : 'md:hidden'
        }`}
      >
        {isEven && (
          <div
            data-aos="fade-right"
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-red-500/30 transition-all shadow-xl"
          >
            {item.badge && (
              <span className="inline-block px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-bold uppercase tracking-wider mb-2 border border-red-500/20">
                {item.badge}
              </span>
            )}
            <h3 className="text-xl font-bold text-white tracking-tight hover:text-red-400 transition-colors">
              {item.title}
            </h3>
            <p className="font-mono uppercase text-red-400 text-xs tracking-wider mt-1">
              {item.role}
            </p>
            <p className="text-white/60 text-sm leading-relaxed mt-3">
              {item.description}
            </p>
          </div>
        )}
      </div>

      {/* Center Spacer on Desktop */}
      <div className="hidden md:block w-[10%]" />

      {/* Right Column (Card on Odd, Spacer on Even) */}
      <div
        className={`w-full md:w-[45%] pl-12 md:pl-0 ${
          !isEven ? 'md:text-left' : 'md:hidden'
        }`}
      >
        {!isEven && (
          <div
            data-aos="fade-left"
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-red-500/30 transition-all shadow-xl"
          >
            {item.badge && (
              <span className="inline-block px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-bold uppercase tracking-wider mb-2 border border-red-500/20">
                {item.badge}
              </span>
            )}
            <h3 className="text-xl font-bold text-white tracking-tight hover:text-red-400 transition-colors">
              {item.title}
            </h3>
            <p className="font-mono uppercase text-red-400 text-xs tracking-wider mt-1">
              {item.role}
            </p>
            <p className="text-white/60 text-sm leading-relaxed mt-3">
              {item.description}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Leadership() {
  if (!leadershipList || leadershipList.length === 0) {
    return null
  }

  return (
    <section
      id="leadership"
      className="bg-[#0a0a0a] pt-24 pb-32 px-6 md:px-12 relative overflow-hidden"
      style={{
        backgroundImage: `
          linear-gradient(to right, #8080800a 1px, transparent 1px),
          linear-gradient(to bottom, #8080800a 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }}
    >
      {/* Torn-paper divider at top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10 pointer-events-none rotate-180 -translate-y-[1px]">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-12 md:h-20 fill-[#ff2a2a]"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-[#ff2a2a] text-xs font-bold uppercase tracking-wider mb-4">
            Activities
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            Leadership & Engagement
          </h2>
          <p className="text-white/50 text-sm md:text-base mt-3 leading-relaxed">
            Hackathons, technical competitions, and community problem-solving initiatives.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical 2px line */}
          <div className="absolute top-0 bottom-0 left-4 md:left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-[#ff2a2a] via-red-500/50 to-white/10" />

          {/* Items */}
          <div className="flex flex-col">
            {leadershipList.map((item, index) => (
              <LeadershipItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
