
import { useEffect, useState, useContext } from 'react'
import { Link, NavLink } from 'react-router'
import { ShoppingBag, UserRound, Menu, X } from 'lucide-react'
import { CartContext } from '../context/CartContext'
import logo from '../assets/images/urban.png'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Shop', path: '/shop' },
  { name: 'Categories', path: '/categories' },
  { name: 'About', path: '/about' },
]

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222321]'

const iconButton = `relative flex size-11 items-center justify-center rounded-full text-[#222321] transition hover:bg-[#E7E1D7] ${focusRing}`

const linkClass = ({ isActive }) =>
  `text-sm font-medium text-[#222321] underline-offset-8 transition hover:underline ${isActive ? 'underline decoration-2' : ''} ${focusRing}`

function Navbar() {
  const { cartCount } = useContext(CartContext)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return

    function closeOnEscape(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E1D9] bg-[#F5F2EB]/95 backdrop-blur-md">
      <nav aria-label="Main" className="flex w-full items-center justify-between px-5 py-3 md:px-10">
        <Link to="/" className={`rounded-md ${focusRing}`}>
          <img src={logo} alt="UrbanWear" className="h-12 w-auto object-contain" />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} end={link.path === '/'} className={linkClass}>
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <Link to="/account" aria-label="My account" className={iconButton}>
            <UserRound size={22} strokeWidth={1.7} aria-hidden="true" />
          </Link>

          <Link to="/cart" aria-label={cartCount > 0 ? `Shopping cart, ${cartCount} items` : 'Shopping cart'} className={iconButton}>
            <ShoppingBag size={22} strokeWidth={1.7} aria-hidden="true" />

            {cartCount > 0 && (
              <span aria-hidden="true" className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#222321] px-1 text-[11px] font-semibold text-white">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>

          <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-menu" className={`${iconButton} md:hidden`}>
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="flex flex-col border-t border-[#E5E1D9] bg-[#F5F2EB] px-5 py-2 md:hidden">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} end={link.path === '/'} onClick={() => setMenuOpen(false)} className={(state) => `py-3 text-base ${linkClass(state)}`}>
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}

export default Navbar
