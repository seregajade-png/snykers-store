import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useBrands } from '../hooks/useApi'
import { getImageUrl } from '../lib/api'

export default function BrandsSection() {
  const { data: brands, isLoading } = useBrands()

  const brandData = (brands || []).map((b) => ({
    name: b.name,
    slug: b.slug,
    image: getImageUrl(b.logo) || '/images/placeholder-brand.png',
  }))

  if (isLoading || brandData.length === 0) return null

  return (
    <section>
      {/* ===== MOBILE ===== */}
      <div className="lg:hidden px-[10px] mt-[50px]">
        {/* Title — Figma: "бренды" Roboto 30px #5b5c5d */}
        <h2 className="font-roboto text-[30px] text-[#5b5c5d] font-normal leading-[35px]">
          БРЕНДЫ
        </h2>

        {/* Grid 2x2 — Figma: 140x156 images + 140x17 label area, gap 20px */}
        <div className="grid grid-cols-2 gap-[20px] mt-[32px]">
          {brandData.slice(0, 4).map((brand) => (
            <Link
              key={brand.slug}
              to={`/catalog?brand=${brand.slug}`}
              className="flex flex-col"
            >
              {/* Image — Figma: 140x156, white bg, rounded 5 */}
              <div className="w-full aspect-[140/156] bg-white rounded-[5px] overflow-hidden flex items-center justify-center p-3">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              {/* Brand name — Figma: Roboto Medium 11px #5b5c5d */}
              <span className="font-roboto font-medium text-[11px] text-[#5b5c5d] mt-[8px] leading-[13px]">
                {brand.name}
              </span>
              {/* Separator line — Figma: 140px, #969696 */}
              <div className="h-[1px] bg-[#969696] mt-[4px]" />
            </Link>
          ))}
        </div>

        {/* Navigation arrows placeholder */}
        <div className="flex justify-center mt-[16px]">
          {/* Arrows would go here — simplified */}
        </div>
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden lg:block max-w-[1856px] mx-auto px-8 py-12">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[30px] text-[#2e2e2e]">БРЕНДЫ</h2>
            <Link to="/catalog">
              <ArrowUpRight size={26} className="text-[#2e2e2e]" />
            </Link>
          </div>
          <div className="h-[1.5px] bg-[#5b5c5d]" />
        </div>

        <div className="flex gap-[30px] overflow-x-auto scrollbar-hide pb-4">
          {brandData.map((brand) => (
            <Link
              key={brand.slug}
              to={`/catalog?brand=${brand.slug}`}
              className="flex-shrink-0 w-[284px] flex flex-col group"
            >
              <div className="w-full h-[320px] bg-white rounded-[15px] overflow-hidden flex items-center justify-center p-8">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain group-hover:scale-110 transition duration-300"
                />
              </div>
              <span className="text-[16px] text-[#2e2e2e] mt-[15px] mb-[15px] uppercase">{brand.name}</span>
              <div className="h-[1.5px] bg-[#5b5c5d]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
