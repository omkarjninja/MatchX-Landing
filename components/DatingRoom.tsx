interface DatingRoomProps {
  isDarkMode: boolean
}

export default function DatingRoom({ isDarkMode }: DatingRoomProps) {
  return (
    <section id="dating-room" className={`py-24 px-6 ${isDarkMode ? 'bg-dark-lighter' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto" id="dating-room">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-8">
              The <span className="text-gradient">Dating Room</span><br />
              Experience
            </h2>
            <p className={`text-xl mb-8 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              A conversation-only space, live from 8:30 PM to 12:01 AM. 
              No full profiles. No images. No pressure. Just your first name and your words.
              <br /><br /><strong>Coming Soon - Join the waitlist to be notified when we launch!</strong>
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-user text-white"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Keep it Simple</h4>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>Just your first name, nothing more.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-comment-dots text-white"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Real Conversations</h4>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>Talk like it's the early internet — curious and authentic.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-clock text-white"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Time-Limited Magic</h4>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>Live chat room open only from 8:30 PM to 12:01 AM.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://plus.unsplash.com/premium_photo-1676690618005-c6bfc28347b9?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="People connecting in the dating room" 
              className="rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">Coming Soon</div>
                <div className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>Join Waitlist</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
