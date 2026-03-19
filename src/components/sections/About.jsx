export default function About() {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-zinc-950 via-black to-zinc-950 relative overflow-hidden">
      {/* Ghost Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <div 
          className="font-display text-white opacity-[0.02] leading-none"
          style={{ 
            fontSize: 'clamp(10rem, 30vw, 28rem)',
            letterSpacing: '0.1em'
          }}
        >
          SIPS
        </div>
      </div>

      {/* Dot Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] text-zinc-500 mb-3">OUR STORY</p>
          <h2 className="text-6xl font-display text-white mb-4">About</h2>
        </div>

        {/* Quote */}
        <div className="mb-16">
          <blockquote className="text-center">
            <p 
              className="text-4xl md:text-5xl italic leading-tight text-zinc-300 mb-6"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              "Every beverage tells a story of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400">
                culture, science, and human connection
              </span>
              {' '}across millennia."
            </p>
          </blockquote>
        </div>

        {/* Body Paragraph */}
        <div className="mb-20 max-w-3xl mx-auto">
          <p className="text-lg text-zinc-400 leading-relaxed text-center">
            From ancient fermented drinks to modern molecular mixology, beverages have shaped civilizations, 
            sparked revolutions, and brought people together. This showcase celebrates 8 iconic categories 
            that represent humanity's endless creativity in transforming simple ingredients into liquid art. 
            Each sip carries the wisdom of generations, the precision of science, and the joy of shared experience.
          </p>
        </div>

        {/* 3-Column Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Culture */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300 group">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 flex items-center justify-center">
              <span className="text-4xl">🌍</span>
            </div>
            <h3 className="text-3xl font-display text-white mb-4 group-hover:text-purple-400 transition-colors">
              Culture
            </h3>
            <p className="text-zinc-400 leading-relaxed">
              Every beverage is a window into tradition, ritual, and the stories of the people who created them across continents and centuries.
            </p>
          </div>

          {/* Science */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300 group">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 flex items-center justify-center">
              <span className="text-4xl">🔬</span>
            </div>
            <h3 className="text-3xl font-display text-white mb-4 group-hover:text-blue-400 transition-colors">
              Science
            </h3>
            <p className="text-zinc-400 leading-relaxed">
              From fermentation chemistry to extraction techniques, each drink represents centuries of experimentation and innovation in food science.
            </p>
          </div>

          {/* Experience */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300 group">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 flex items-center justify-center">
              <span className="text-4xl">✨</span>
            </div>
            <h3 className="text-3xl font-display text-white mb-4 group-hover:text-orange-400 transition-colors">
              Experience
            </h3>
            <p className="text-zinc-400 leading-relaxed">
              Beyond nutrition, beverages create moments of connection, comfort, and celebration that define our daily rituals and special occasions.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
