interface NotJustForDatingProps {
  isDarkMode: boolean
}

export default function NotJustForDating({ isDarkMode }: NotJustForDatingProps) {
  return (
    <section className={`py-24 px-6 ${isDarkMode ? 'bg-dark-lighter' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-6">We're Not Just For Dating</h2>
          <p className={`text-xl max-w-3xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            MatchX is where connections start – whether for love, friendship, or growth.
          </p>
        </div>

        <div className="space-y-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1509873889234-3cdbfe2e6740?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Dating" 
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-primary mb-6">Meet Someone on MatchX Date</h3>
              <p className={`text-xl leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Find someone you really want to date, then go ahead and take the first step. 
                Make a real connection, do what you both love, and most importantly, have fun.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="lg:order-2">
              <img 
                src="https://images.unsplash.com/photo-1713054865137-c3eb1b662460?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Friends" 
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            <div className="lg:order-1">
              <h3 className="text-3xl font-bold text-primary mb-6">Make New Friends on MatchX Friends</h3>
              <p className={`text-xl leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Meet someone like you or unlike you. Make new friends and find new things to do together — 
                whether you're at home or out and about.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1532932371123-928bc0091ec0?q=80&w=1289&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Travel" 
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-primary mb-6">Explore Together with MatchX Travel</h3>
              <p className={`text-xl leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Find a travel buddy or someone to join your next adventure. From quick weekend getaways to dream destinations, make the journey even better with the right company.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
