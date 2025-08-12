'use client'

interface HeaderProps {
  onThemeToggle: () => void
  isDarkMode: boolean
}

export default function Header({ onThemeToggle, isDarkMode }: HeaderProps) {
  return (
    <header className="w-full px-6 py-6 flex justify-between items-center shadow-lg bg-white text-gray-900 sticky top-0 z-50">
      <h1 className="text-3xl font-bold text-gradient">MatchX</h1>
      <nav className="hidden md:flex space-x-8 text-sm font-semibold">
        <a href="#features" className="hover:text-primary transition-colors duration-300">Features</a>
        <a href="#dating-room" className="hover:text-primary transition-colors duration-300">Dating Room</a>
        <a href="#how-it-works" className="hover:text-primary transition-colors duration-300">How It Works</a>
        <a href="#join" className="hover:text-primary transition-colors duration-300">Join</a>
      </nav>
      <div className="flex items-center space-x-4">
        <button onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })} className="hidden md:block bg-primary hover:bg-secondary transition-colors duration-300 text-white font-semibold px-6 py-3 rounded-full shadow-lg">
          Join Waitlist
        </button>
        <button 
          onClick={onThemeToggle}
          className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-300"
        >
          <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'} text-gray-600`}></i>
        </button>
      </div>
    </header>
  )
}
