import { Link } from 'react-router-dom'
import { Search, Heart, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

const menuItems = [
  { label: 'РАСПРОДАЖА', to: '/catalog?sale=true' },
  { label: 'НОВИНКИ', to: '/catalog?badge=new' },
  { label: 'МУЖСКОЕ', to: '/catalog?gender=male' },
  { label: 'ЖЕНСКОЕ', to: '/catalog?gender=female' },
  { label: 'ПОМОЩЬ', to: '/delivery' },
]

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={onClose}
          />

          {/* Figma: Menu 256px wide, right-aligned, bg #f6f6f6 */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 right-0 bottom-0 w-[256px] bg-[#f6f6f6] z-[70] flex flex-col px-[10px] pt-[13px]"
          >
            {/* Top row: "меню" + icons + X */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[15px]">
                {/* Figma: "меню" Roboto 20px #121212 */}
                <span className="font-roboto text-[20px] text-[#121212] leading-[20px]">МЕНЮ</span>
                {/* Icons: search 22x22, heart 22x22 */}
                <Search size={22} strokeWidth={1.5} className="text-[#121212]" />
                <Heart size={20} strokeWidth={1.5} className="text-[#121212]" />
              </div>
              {/* X close — Figma: 16x16 */}
              <button onClick={onClose}>
                <X size={16} className="text-[#121212]" />
              </button>
            </div>

            {/* Separator — Figma: line #969696, 236px wide at y=45 */}
            <div className="h-[1px] bg-[#969696] mt-[19px]" />

            {/* Menu items — Figma: Roboto 13px #121212, gap 30px between baseline */}
            <nav className="flex flex-col gap-[15px] mt-[20px]">
              {menuItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className="font-roboto text-[13px] text-[#121212] leading-[15px]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Bottom: "reset all" link — Figma: Roboto 13px #121212, underline */}
            <div className="mt-auto mb-[31px]">
              <button className="font-roboto text-[13px] text-[#121212] leading-[15px]">
                <span className="border-b border-[#121212]">reset all</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
