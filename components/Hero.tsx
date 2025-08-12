interface HeroProps {
  isDarkMode: boolean
}

export default function Hero({ isDarkMode }: HeroProps) {
  return (
    <section className="hero-gradient text-center py-32 px-6 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative z-10 max-w-5xl mx-auto">
        <h2 className="text-6xl md:text-7xl font-bold mb-8 leading-tight">
          Where <span className="text-accent">Real</span> Connections<br />Will Happen
        </h2>
        <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed opacity-90">
          Swipe, match, chat — just like the rest. But when the clock hits 8:30 PM, the Dating Room will open. 
          No photos, no bios, just first names and real conversations until 12:01 AM.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })} className="gradient-bg hover:shadow-2xl transition-all duration-300 text-white font-bold px-8 py-4 rounded-full text-lg shadow-lg transform hover:scale-105">
            Join the Waitlist
          </button>
          <button onClick={() => document.getElementById('dating-room')?.scrollIntoView({ behavior: 'smooth' })} className="bg-white hover:bg-gray-100 transition-colors duration-300 text-primary font-bold px-8 py-4 rounded-full text-lg shadow-lg">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}
