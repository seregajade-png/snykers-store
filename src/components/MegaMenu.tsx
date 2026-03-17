import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useBrands } from '../hooks/useApi'
import { getImageUrl } from '../lib/api'

interface MegaMenuProps {
  isOpen: boolean
  onClose: () => void
}

export default function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  const { data: brands } = useBrands()
  const [activeBrandSlug, setActiveBrandSlug] = useState<string | null>(null)

  const activeBrand = brands?.find((b) => b.slug === activeBrandSlug)

  return (
    <div
      className={`
        absolute left-1/2 -translate-x-1/2 top-full z-50
        w-screen max-w-[1856px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.12)]
        transition-all duration-200 origin-top
        ${isOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-95 pointer-events-none'}
      `}
      onMouseLeave={onClose}
    >
      <div className="flex min-h-[320px]">
        {/* Left column — Brand list */}
        <div className="w-[280px] border-r border-[#e5e5e5] py-6 px-6 overflow-y-auto max-h-[520px]">
          {brands?.map((brand) => (
            <Link
              key={brand.id}
              to={`/brand/${brand.slug}`}
              onClick={onClose}
              onMouseEnter={() => setActiveBrandSlug(brand.slug)}
              className={`
                flex items-center gap-3 py-2.5 px-3 rounded-md font-arimo text-[16px] transition-colors
                ${activeBrandSlug === brand.slug
                  ? 'bg-[#f0f0f0] text-[#121212]'
                  : 'text-[#2e2e2e] hover:bg-[#f6f6f6]'
                }
              `}
            >
              {brand.logo && (
                <img
                  src={getImageUrl(brand.logo)}
                  alt={brand.name}
                  className="w-6 h-6 object-contain flex-shrink-0"
                />
              )}
              <span>{brand.name}</span>
            </Link>
          ))}
        </div>

        {/* Right column — Models for active brand */}
        <div className="flex-1 py-6 px-8">
          {activeBrand ? (
            <>
              <h3 className="font-arimo text-[18px] font-bold text-[#121212] mb-4">
                {activeBrand.name}
              </h3>
              {activeBrand.models && activeBrand.models.length > 0 ? (
                <div className="grid grid-cols-3 gap-x-8 gap-y-2">
                  {activeBrand.models.map((model) => (
                    <Link
                      key={model.id}
                      to={`/catalog?brand=${activeBrand.slug}&model=${model.slug}`}
                      onClick={onClose}
                      className="font-arimo text-[15px] text-[#2e2e2e] hover:text-[#ff5a00] transition-colors py-1.5"
                    >
                      {model.name}
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-[14px] text-[#999]">Модели не найдены</p>
              )}

              <Link
                to={`/brand/${activeBrand.slug}`}
                onClick={onClose}
                className="inline-block mt-6 font-arimo text-[14px] text-[#ff5a00] hover:underline"
              >
                Все товары {activeBrand.name} &rarr;
              </Link>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-[15px] text-[#999]">
              Наведите на бренд, чтобы увидеть модели
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
