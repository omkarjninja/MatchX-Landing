interface RulesProps {
  isDarkMode: boolean
}

export default function Rules({ isDarkMode }: RulesProps) {
  return (
    <section className={`py-24 px-6 ${isDarkMode ? 'bg-dark-light' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-8">Privacy-First & Distraction-Free</h2>
        <p className={`text-xl mb-16 max-w-3xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          We've designed the Dating Room to focus on what really matters: genuine human connection.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className={`p-8 rounded-2xl shadow-xl card-hover ${isDarkMode ? 'bg-dark-lighter' : 'bg-white'}`}>
            <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-user text-2xl text-white"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Only First Names</h3>
            <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>No surnames, no profile overload — just keep it simple and safe.</p>
          </div>

          <div className={`p-8 rounded-2xl shadow-xl card-hover ${isDarkMode ? 'bg-dark-lighter' : 'bg-white'}`}>
            <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-ban text-2xl text-white"></i>
            </div>
            <h3 className="text-3xl font-bold mb-4">No Photos or Bios</h3>
            <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Focus on words, not appearances, during conversations.</p>
          </div>

          <div className={`p-8 rounded-2xl shadow-xl card-hover ${isDarkMode ? 'bg-dark-lighter' : 'bg-white'}`}>
            <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-shield-alt text-2xl text-white"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">No Contact Info</h3>
            <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Phone numbers, social handles, and other links are automatically blocked.</p>
          </div>

          <div className={`p-8 rounded-2xl shadow-xl card-hover ${isDarkMode ? 'bg-dark-lighter' : 'bg-white'}`}>
            <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-hand-paper text-2xl text-white"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Respectful Behavior</h3>
            <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Break the rules, and you're out. We keep the space friendly and welcoming.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
