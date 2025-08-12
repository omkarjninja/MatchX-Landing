interface FeaturesProps {
  isDarkMode: boolean
}

export default function Features({ isDarkMode }: FeaturesProps) {
  return (
    <section id="features" className={`py-24 px-6 ${isDarkMode ? 'bg-dark-light' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-6">Why Choose MatchX?</h2>
          <p className={`text-xl max-w-3xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            We're redefining what it means to connect in the digital age
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
          <div className={`rounded-2xl shadow-xl p-8 card-hover ${isDarkMode ? 'bg-dark-lighter' : 'bg-white'}`}>
            <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-heart text-2xl text-white"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Genuine Matches</h3>
            <p className={`text-lg leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              We prioritize real people and real intentions – not just endless swiping. 
              Our algorithm focuses on compatibility and genuine interest.
            </p>
          </div>
          
          <div className={`rounded-2xl shadow-xl p-8 card-hover ${isDarkMode ? 'bg-dark-lighter' : 'bg-white'}`}>
            <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-comments text-2xl text-white"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Smart Conversations</h3>
            <p className={`text-lg leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              AI-assisted conversation prompts help you break the ice and connect better. 
              Never run out of things to talk about.
            </p>
          </div>
          
          <div className={`rounded-2xl shadow-xl p-8 card-hover ${isDarkMode ? 'bg-dark-lighter' : 'bg-white'}`}>
            <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-shield-alt text-2xl text-white"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Safe & Secure</h3>
            <p className={`text-lg leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Your privacy and safety is our top priority. End-to-end encryption and 
              strict community guidelines ensure a secure environment.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
