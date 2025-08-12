interface FooterProps {
  isDarkMode: boolean
}

export default function Footer({ isDarkMode }: FooterProps) {
  return (
    <footer className="text-center py-12 bg-dark text-white">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold text-accent mb-4">MatchX</h3>
        <p className="text-gray-300 mb-6">Where real connections happen, one conversation at a time.</p>
        <div className="flex justify-center space-x-6 mb-6">
          <a href="#" className="text-gray-300 hover:text-accent transition-colors duration-300">
            <i className="fab fa-twitter text-xl"></i>
          </a>
          <a href="#" className="text-gray-300 hover:text-accent transition-colors duration-300">
            <i className="fab fa-instagram text-xl"></i>
          </a>
          <a href="#" className="text-gray-300 hover:text-accent transition-colors duration-300">
            <i className="fab fa-facebook text-xl"></i>
          </a>
        </div>
        <p className="text-gray-400 text-sm">© 2025 MatchX. All rights reserved.</p>
      </div>
    </footer>
  )
}
