interface CTAProps {
  isDarkMode: boolean
}

export default function CTA({ isDarkMode }: CTAProps) {
  return (
    <section id="join" className="py-24 px-6 hero-gradient text-white text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative z-10 max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold mb-8">Join the Waitlist for Early Access</h2>
        <p className="text-xl mb-12 opacity-90 leading-relaxed">
          Be among the first to experience the Dating Room when we launch.<br /> 
          It's anonymous. It's time-limited. And it's free.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })} className="gradient-bg hover:shadow-2xl transition-all duration-300 text-white font-bold px-10 py-5 rounded-full text-xl shadow-lg transform hover:scale-105">
            Join the Waitlist
          </button>
          <button className="bg-white hover:bg-gray-100 transition-colors duration-300 text-primary font-bold px-10 py-5 rounded-full text-xl shadow-lg">
            Get Early Access
          </button>
        </div>
      </div>
    </section>
  )
}
