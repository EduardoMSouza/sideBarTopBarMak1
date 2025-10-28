import { Link } from 'react-router-dom'
import { FiActivity } from 'react-icons/fi'

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <FiActivity className="text-green-600" size={24} />
          <span>FitTrack</span>
        </Link>
        <nav className="text-sm text-zinc-600">
          <a href="https://react.dev" target="_blank" className="hover:text-zinc-900">React</a>
        </nav>
      </div>
    </header>
  )
}

export default Header

