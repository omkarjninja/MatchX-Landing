interface HowItWorksProps {
  isDarkMode: boolean
}

export default function HowItWorks({ isDarkMode }: HowItWorksProps) {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-6">Your Future Daily Dating Flow</h2>
          <p className={`text-xl max-w-3xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Simple, structured, and designed for real connections every night.
            <br /><br /><span className="text-primary font-semibold">Join the waitlist to be first in line when we launch!</span>
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="relative mb-8">
              <img 
                src="https://images.unsplash.com/photo-1494774157365-9e04c6720e47?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Step 1: Create Profile" 
                className="w-full h-48 object-cover rounded-2xl shadow-lg mb-4"
              />
              <div className="absolute -top-4 -right-4 w-12 h-12 gradient-bg rounded-full flex items-center justify-center text-white font-bold text-xl">1</div>
            </div>
            <h3 className="text-xl font-bold mb-3">Create & Match</h3>
            <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>Create your profile and match anytime — like any dating app.</p>
          </div>

          <div className="text-center">
            <div className="relative mb-8">
              <img 
                src="https://images.unsplash.com/photo-1570728725576-2de2c7ec1240?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Step 2: Room Opens" 
                className="w-full h-48 object-cover rounded-2xl shadow-lg mb-4"
              />
              <div className="absolute -top-4 -right-4 w-12 h-12 gradient-bg rounded-full flex items-center justify-center text-white font-bold text-xl">2</div>
            </div>
            <h3 className="text-xl font-bold mb-3">Room Opens</h3>
            <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>When the clock strikes 8:30 PM, the Dating Room will open.</p>
          </div>

          <div className="text-center">
            <div className="relative mb-8">
              <img 
                src="https://images.unsplash.com/photo-1576419575902-47ba2494d7a8?q=80&w=2312&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Step 3: Start Chatting" 
                className="w-full h-48 object-cover rounded-2xl shadow-lg mb-4"
              />
              <div className="absolute -top-4 -right-4 w-12 h-12 gradient-bg rounded-full flex items-center justify-center text-white font-bold text-xl">3</div>
            </div>
            <h3 className="text-xl font-bold mb-3">Start Chatting</h3>
            <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>Join, meet someone randomly, and start chatting anonymously.</p>
          </div>

          <div className="text-center">
            <div className="relative mb-8">
              <img 
                src="https://images.unsplash.com/photo-1542338332-76971ae8c292?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGF0aW5nfGVufDB8fDB8fHww" 
                alt="Step 4: Room Closes" 
                className="w-full h-48 object-cover rounded-2xl shadow-lg mb-4"
              />
              <div className="absolute -top-4 -right-4 w-12 h-12 gradient-bg rounded-full flex items-center justify-center text-white font-bold text-xl">4</div>
            </div>
            <h3 className="text-xl font-bold mb-3">Room Closes</h3>
            <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>At 12:01 AM, the room will close — conversations end there.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
