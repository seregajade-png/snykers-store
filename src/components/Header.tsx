import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Heart, ShoppingBag } from 'lucide-react'
import { useCartStore } from '../stores/cartStore'
import { useWishlistStore } from '../stores/wishlistStore'
import MegaMenu from './MegaMenu'
import MobileMenu from './MobileMenu'
import CartDrawer from './CartDrawer'
import SearchDrawer from './SearchDrawer'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [megaMenuOpen, setMegaMenuOpen] = useState(false)
  const totalCartItems = useCartStore((s) => s.totalItems)
  const totalWishlistItems = useWishlistStore((s) => s.totalItems)

  return (
    <header className="sticky top-0 z-50 bg-[#f6f6f6]">
      {/* Mobile header — Figma: 320x50 */}
      <div className="lg:hidden h-[50px] px-[10px] flex items-center justify-between">
        {/* Left: icons — Figma: search(20x20) + heart(18x18) + bag(20x20) */}
        <div className="flex items-center gap-[10px]">
          <button onClick={() => setSearchOpen(true)} className="w-[20px] h-[20px] flex items-center justify-center">
            <Search size={20} strokeWidth={1.5} className="text-[#121212]" />
          </button>
          <Link to="/wishlist" className="relative w-[18px] h-[18px] flex items-center justify-center">
            <Heart size={18} strokeWidth={1.5} className="text-[#121212]" />
            {totalWishlistItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#ff5a00] text-white text-[8px] w-[14px] h-[14px] rounded-full flex items-center justify-center font-bold">
                {totalWishlistItems()}
              </span>
            )}
          </Link>
          <button onClick={() => setCartOpen(true)} className="relative w-[20px] h-[20px] flex items-center justify-center">
            <ShoppingBag size={20} strokeWidth={1.5} className="text-[#121212]" />
            {totalCartItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#ff5a00] text-white text-[8px] w-[14px] h-[14px] rounded-full flex items-center justify-center font-bold">
                {totalCartItems()}
              </span>
            )}
          </button>
        </div>

        {/* Right: Burger — Figma: 30x8, two lines #121212 */}
        <button
          onClick={() => setMenuOpen(true)}
          className="w-[30px] h-[8px] flex flex-col justify-between"
        >
          <div className="w-full h-[1px] bg-[#121212]" />
          <div className="w-full h-[1px] bg-[#121212]" />
        </button>
      </div>

      {/* Mobile separator — Figma: 300px line, #121212 */}
      <div className="lg:hidden mx-[10px] h-[1px] bg-[#121212]" />

      {/* Desktop header */}
      <div className="hidden lg:flex max-w-[1856px] mx-auto px-8 py-8 items-center justify-between">
        <nav className="flex items-center gap-[60px]">
          <Link to="/catalog?sale=true" className="text-[20px] text-[#2e2e2e] hover:opacity-70 transition">
            Распродажа
          </Link>
          <Link to="/catalog?badge=new" className="text-[20px] text-[#2e2e2e] hover:opacity-70 transition">
            Новинки
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setMegaMenuOpen(true)}
            onMouseLeave={() => setMegaMenuOpen(false)}
          >
            <span className="text-[20px] text-[#2e2e2e] hover:opacity-70 transition cursor-pointer">
              Бренды
            </span>
            <MegaMenu isOpen={megaMenuOpen} onClose={() => setMegaMenuOpen(false)} />
          </div>
          <Link to="/catalog?gender=male" className="text-[20px] text-[#2e2e2e] hover:opacity-70 transition">
            Мужское
          </Link>
          <Link to="/catalog?gender=female" className="text-[20px] text-[#2e2e2e] hover:opacity-70 transition">
            Женское
          </Link>
        </nav>

        <div className="flex items-center gap-[30px]">
          <button onClick={() => setSearchOpen(true)} className="hover:opacity-70 transition">
            <Search size={22} strokeWidth={1.5} />
          </button>
          <Link to="/wishlist" className="relative hover:opacity-70 transition">
            <Heart size={22} strokeWidth={1.5} />
            {totalWishlistItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#ff5a00] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {totalWishlistItems()}
              </span>
            )}
          </Link>
          <button onClick={() => setCartOpen(true)} className="relative hover:opacity-70 transition">
            <ShoppingBag size={22} strokeWidth={1.5} />
            {totalCartItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#ff5a00] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {totalCartItems()}
              </span>
            )}
          </button>
        </div>
      </div>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <SearchDrawer isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  )
}
