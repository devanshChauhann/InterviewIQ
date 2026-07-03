import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'
import Button from './Button'
import { useAuth } from '../hooks/useAuth'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'History', to: '/history' },
  { label: 'Setup', to: '/interview-setup' },
  { label: 'Feedback', to: '/feedback' },
  { label: 'Profile', to: '/profile' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { isAuthenticated, user } = useAuth()
  const userInitials = user?.initials || 'U'

  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0F172A]/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <NavLink to="/" className="text-lg font-bold text-white">
          MockInterview<span className="text-indigo-300"> AI</span>
        </NavLink>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <NavLink
              to="/profile"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500 text-sm font-bold text-white"
              aria-label="Open profile"
            >
              {userInitials}
            </NavLink>
          ) : (
            <>
              <NavLink to="/login" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:text-white">
                Login
              </NavLink>
              <Button to="/register" className="min-h-10 px-4 py-2">
                Register
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.06] text-slate-200 md:hidden"
          aria-label="Toggle navigation"
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-white/[0.06] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={navLinkClass}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            {!isAuthenticated && (
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Button to="/login" variant="secondary" onClick={() => setIsOpen(false)}>
                  Login
                </Button>
                <Button to="/register" onClick={() => setIsOpen(false)}>
                  Register
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
