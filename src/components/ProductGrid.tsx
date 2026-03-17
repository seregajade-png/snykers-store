import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import ProductCard from './ProductCard'
import type { Product } from '../types'

interface Props {
  products: Product[]
  title?: string
}

export default function ProductGrid({ products, title }: Props) {
  return (
    <section>
      {/* ===== MOBILE ===== */}
      <div className="lg:hidden px-[10px] mt-[50px]">
        {title && (
          <h2 className="font-roboto text-[30px] text-[#5b5c5d] font-normal leading-[35px] mb-[50px] uppercase">
            {title}
          </h2>
        )}
        <div className="grid grid-cols-2 gap-[11px]">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <Link
          to="/catalog"
          className="flex items-center justify-center w-full h-[39px] border border-[#5b5c5d] rounded-[5px] font-roboto text-[13px] text-[#5b5c5d] mt-[30px]"
        >
          ВСЕ ТОВАРЫ
        </Link>
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden lg:block max-w-[1856px] mx-auto px-8">
        {title && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[30px] text-[#2e2e2e]">{title}</h2>
              <Link to="/catalog">
                <ArrowUpRight size={26} className="text-[#2e2e2e]" />
              </Link>
            </div>
            <div className="h-[1.5px] bg-[#c2c2c2]" />
          </div>
        )}
        <div className="grid grid-cols-4 gap-[32px]">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
