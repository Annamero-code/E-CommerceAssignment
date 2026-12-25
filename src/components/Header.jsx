
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Menu,
  Search,
  ShoppingCart,
  UserRound,
  X,
} from 'lucide-react'
import { useSelector } from 'react-redux'

const navClass = ({ isActive }) =>
  `text-sm font-medium transition hover:text-gray-500 ${
    isActive ? 'text-black' : 'text-gray-600'
  }`

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  )

  const handleSearch = (event) => {
    event.preventDefault()

    if (search.trim()) {
      navigate(`/category?search=${encodeURIComponent(search.trim())}`)
      setSearch('')
      setMenuOpen(false)
    }
  }

  const handleSectionLink = (section) => {
    setMenuOpen(false)

    navigate('/')

    setTimeout(() => {
      document.getElementById(section)?.scrollIntoView({
        behavior: 'smooth',
      })
    }, 100)
  }

  return (
    <>
      <div className="bg-black px-4 py-2 text-center text-xs text-white sm:text-sm">
        Sign up and get 20% off your first order.
        <Link to="/category" className="ml-1 underline underline-offset-2">
          Shop now
        </Link>
      </div>

      <header className="sticky top-0 z-30 border-b border-gray-100 bg-white">
        <div className="container-page flex h-[76px] items-center gap-7">
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <Link
            to="/"
            className="shrink-0 text-[27px] font-black tracking-[-1.8px]"
          >
            SHOP.CO
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/category" className={navClass}>
              Shop
            </NavLink>

            <button
              onClick={() => handleSectionLink('new-arrivals')}
              className="text-sm font-medium text-gray-600 hover:text-black"
            >
              New Arrivals
            </button>

            <button
              onClick={() => handleSectionLink('top-selling')}
              className="text-sm font-medium text-gray-600 hover:text-black"
            >
              Top Selling
            </button>
          </nav>

          <form
            onSubmit={handleSearch}
            className="ml-auto hidden max-w-[470px] flex-1 items-center gap-3 rounded-full bg-[#f0f0f0] px-4 py-3 md:flex"
          >
            <Search size={18} className="text-gray-500" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search products"
              placeholder="Search for products..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </form>

          <div className="ml-auto flex items-center gap-4 md:ml-0">
            <Link
              to="/category"
              className="md:hidden"
              aria-label="Search products"
            >
              <Search size={21} />
            </Link>

            <Link to="/cart" className="relative" aria-label="Shopping cart">
              <ShoppingCart size={22} />

              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-black px-1 text-[10px] text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <button aria-label="Account" className="hidden sm:block">
              <UserRound size={21} />
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="container-page flex flex-col gap-4 border-t border-gray-100 py-5 md:hidden">
            <NavLink
              onClick={() => setMenuOpen(false)}
              to="/category"
              className={navClass}
            >
              Shop all
            </NavLink>

            <button
              onClick={() => handleSectionLink('new-arrivals')}
              className="text-left text-sm"
            >
              New Arrivals
            </button>

            <button
              onClick={() => handleSectionLink('top-selling')}
              className="text-left text-sm"
            >
              Top Selling
            </button>
          </nav>
        )}
      </header>
    </>
  )
}
