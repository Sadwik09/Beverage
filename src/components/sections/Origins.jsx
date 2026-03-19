import { BEVERAGES } from '../../data/beverages'

export default function Origins() {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-black via-zinc-950 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] text-zinc-500 mb-3">GLOBAL HERITAGE</p>
          <h2 className="text-6xl font-display text-white mb-4">Origins</h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Discover where each beverage began its journey through history
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {BEVERAGES.map((bev) => (
            <div
              key={bev.id}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 group"
            >
              {/* Emoji with colored drop shadow */}
              <div className="mb-6 flex justify-center">
                <span 
                  className="text-7xl block transition-transform duration-300 group-hover:scale-110"
                  style={{
                    filter: `drop-shadow(0 8px 16px ${bev.color}80)`
                  }}
                >
                  {bev.emoji}
                </span>
              </div>

              {/* Beverage Name */}
              <h3 className="text-2xl font-display text-white text-center mb-4">
                {bev.name}
              </h3>

              {/* Origin Location */}
              <div className="flex items-center justify-center gap-2 mb-4 text-zinc-400">
                <span className="text-lg">📍</span>
                <span className="text-sm">{bev.origin}</span>
              </div>

              {/* Discovery Date Badge */}
              <div className="flex justify-center">
                <div
                  className="px-4 py-2 rounded-full text-xs font-mono font-bold"
                  style={{
                    background: `${bev.color}20`,
                    border: `1px solid ${bev.color}60`,
                    color: bev.color,
                    boxShadow: `0 0 12px ${bev.color}40`
                  }}
                >
                  {bev.discovered}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
