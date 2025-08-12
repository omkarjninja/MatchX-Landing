interface WhyItWorksProps {
  isDarkMode: boolean
}

export default function WhyItWorks({ isDarkMode }: WhyItWorksProps) {
  return (
    <section className={`py-24 px-6 text-center ${isDarkMode ? 'bg-dark-light' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold mb-8">Because Connection is More Than a Swipe</h2>
        <p className={`text-xl leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          The Dating Room gives you the chance to connect without filters, without pressure, and without distractions.  
          When people focus on words, something different happens. Something real.
        </p>
      </div>
    </section>
  )
}
