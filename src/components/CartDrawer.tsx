import { Link } from 'react-router-dom'
import { X, Plus, Minus, Trash2 } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCartStore } from '../stores/cartStore'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore()

  const formatPrice = (price: number) => price.toLocaleString('ru-RU') + ' ₽'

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
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 h-16 border-b border-[#ebebeb] shrink-0">
              <h2 className="text-[14px] font-bold uppercase tracking-wider text-[#2e2e2e]">Корзина</h2>
              <button onClick={onClose}>
                <X size={22} className="text-[#2e2e2e]" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <p className="text-[#8f8f8f] text-[14px] mb-4">Корзина пуста</p>
                  <Link
                    to="/catalog"
                    onClick={onClose}
                    className="text-[14px] text-[#ff5a00] underline"
                  >
                    Перейти в каталог
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div
                      key={`${item.id}-${item.color}-${item.sizeRu}`}
                      className="flex gap-4"
                    >
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={onClose}
                        className="w-20 h-20 bg-[#f5f5f5] rounded-[10px] overflow-hidden shrink-0"
                      >
                        <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
                      </Link>

                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] text-[#8f8f8f] uppercase">{item.brand}</p>
                        <p className="text-[14px] font-medium text-[#2e2e2e] truncate">{item.name}</p>
                        <p className="text-[12px] text-[#8f8f8f] mt-0.5">
                          Размер: {item.sizeEu ? `EU ${item.sizeEu}` : item.sizeRu}
                        </p>
                        <p className="text-[14px] font-bold text-[#2e2e2e] mt-1">
                          {formatPrice(item.price)}
                        </p>

                        <div className="flex items-center gap-3 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.color, item.sizeRu, item.quantity - 1)}
                            className="w-7 h-7 border border-[#c2c2c2] flex items-center justify-center hover:border-[#2e2e2e] transition"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-[14px] font-medium w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.color, item.sizeRu, item.quantity + 1)}
                            className="w-7 h-7 border border-[#c2c2c2] flex items-center justify-center hover:border-[#2e2e2e] transition"
                          >
                            <Plus size={12} />
                          </button>
                          <button
                            onClick={() => removeItem(item.id, item.color, item.sizeRu)}
                            className="ml-auto text-[#8f8f8f] hover:text-[#ff5a00] transition"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#ebebeb] px-6 py-4 shrink-0 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#8f8f8f]">Итого</span>
                  <span className="text-[18px] font-bold text-[#2e2e2e]">{formatPrice(totalPrice())}</span>
                </div>
                <Link
                  to="/cart"
                  onClick={onClose}
                  className="block w-full bg-[#2e2e2e] text-white text-center py-4 text-[14px] uppercase tracking-wider font-bold hover:bg-[#1a1a1a] transition rounded-[5px]"
                >
                  Оформить заказ
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
