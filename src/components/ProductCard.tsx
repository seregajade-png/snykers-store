import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useWishlistStore } from '../stores/wishlistStore'
import type { Product } from '../types'

interface Props {
  product: Product
}

export default function ProductCard({ product }: Props) {
  const { isInWishlist, addItem, removeItem } = useWishlistStore()
  const inWishlist = isInWishlist(product.id)

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (inWishlist) {
      removeItem(product.id)
    } else {
      addItem({
        id: product.id,
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        image: product.images[0],
        price: product.price,
        colors: product.colors,
      })
    }
  }

  return (
    <Link to={`/product/${product.slug}`} className="block group">
      {/* ===== MOBILE: Figma card 180x244, image 180x225 bg #f3f3f3 ===== */}
      <div className="lg:hidden">
        <div className="relative w-full aspect-[180/225] bg-[#f3f3f3] overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-contain p-4"
          />
        </div>
        <div className="mt-[6px]">
          <span className="font-roboto font-medium text-[11px] text-[#5b5c5d] leading-[13px]">
            {product.brand}
          </span>
        </div>
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden lg:block">
        <div className="relative w-full aspect-[440/310] bg-[#f5f5f5] rounded-t-[15px] overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition duration-500"
          />
          <button
            onClick={toggleWishlist}
            className="absolute top-[24px] right-[24px] z-10"
          >
            <Heart
              size={20}
              strokeWidth={1.5}
              className={inWishlist ? 'fill-[#ff5a00] stroke-[#ff5a00]' : 'stroke-[#2e2e2e]'}
            />
          </button>
        </div>

        <div className="bg-white rounded-b-[15px] px-[29px] py-[35px] flex flex-col gap-[12px]">
          {product.colors.length > 0 && (
            <div className="flex gap-[12px]">
              {product.colors.slice(0, 4).map((c, i) => (
                <div
                  key={i}
                  className="w-[36px] h-[36px] rounded-full"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
          <span className="font-bold text-[22px] text-[#18191d] leading-[21px]">
            {product.brand}
          </span>
          <span className="font-bold text-[14px] text-[#18191d] leading-[19.8px]">
            {product.name}
          </span>
          <span className="font-bold text-[16px] text-[#18191d] leading-[12px] mt-1">
            ОТ {product.price.toLocaleString('ru-RU')}&nbsp;&nbsp;₽
          </span>
        </div>
      </div>
    </Link>
  )
}
