import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { X, Search } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useSearch } from '../hooks/useApi'

interface SearchDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function SearchDrawer({ isOpen, onClose }: SearchDrawerProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const { data, isLoading } = useSearch(query)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    } else {
      setQuery('')
    }
  }, [isOpen])

  const products = data?.products ?? []
  const brands = data?.brands ?? []
  const hasResults = products.length > 0 || brands.length > 0
  const showEmpty = query.length >= 2 && !isLoading && !hasResults

  const formatPrice = (price: number) => price.toLocaleString('ru-RU') + ' ₽'

  const getImage = (product: any) => {
    if (product.images_data?.length > 0) {
      const img = product.images_data[0]
      if (img.url) return img.url
    }
    return '/placeholder.png'
  }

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

          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 left-0 right-0 bg-white z-[70] max-h-[80vh] flex flex-col"
          >
            {/* Search input */}
            <div className="flex items-center gap-4 px-6 lg:px-12 h-16 border-b border-[#ebebeb] shrink-0">
              <Search size={20} className="text-[#8f8f8f] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск товаров..."
                className="flex-1 text-[16px] text-[#2e2e2e] bg-transparent outline-none placeholder:text-[#8f8f8f]"
              />
              <button onClick={onClose}>
                <X size={22} className="text-[#2e2e2e]" />
              </button>
            </div>

            {/* Results */}
            <div className="flex-1 overflow-y-auto px-6 lg:px-12 py-6">
              {isLoading && query.length >= 2 && (
                <p className="text-[14px] text-[#8f8f8f]">Поиск...</p>
              )}

              {showEmpty && (
                <p className="text-[14px] text-[#8f8f8f]">Ничего не найдено по запросу «{query}»</p>
              )}

              {/* Brands */}
              {brands.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#8f8f8f] mb-3">Бренды</h3>
                  <div className="flex flex-wrap gap-2">
                    {brands.map((brand: any) => (
                      <Link
                        key={brand.id}
                        to={`/catalog?brand=${brand.slug}`}
                        onClick={onClose}
                        className="px-4 py-2 bg-[#f5f5f5] rounded-full text-[14px] text-[#2e2e2e] hover:bg-[#ebebeb] transition"
                      >
                        {brand.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Products */}
              {products.length > 0 && (
                <div>
                  <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#8f8f8f] mb-3">Товары</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                    {products.slice(0, 12).map((product: any) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={onClose}
                        className="group"
                      >
                        <div className="aspect-square bg-[#f5f5f5] rounded-[10px] overflow-hidden mb-2">
                          <img
                            src={getImage(product)}
                            alt={product.name}
                            className="w-full h-full object-contain p-3 group-hover:scale-105 transition duration-300"
                          />
                        </div>
                        <p className="text-[12px] text-[#8f8f8f] uppercase truncate">
                          {product.brand?.name || ''}
                        </p>
                        <p className="text-[13px] font-medium text-[#2e2e2e] truncate">
                          {product.name}
                        </p>
                        <p className="text-[13px] font-bold text-[#2e2e2e] mt-0.5">
                          {formatPrice(product.price)}
                        </p>
                      </Link>
                    ))}
                  </div>

                  {products.length > 12 && (
                    <Link
                      to={`/catalog?search=${encodeURIComponent(query)}`}
                      onClick={onClose}
                      className="inline-block mt-4 text-[14px] text-[#ff5a00] hover:underline"
                    >
                      Показать все результаты ({data?.total})
                    </Link>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
