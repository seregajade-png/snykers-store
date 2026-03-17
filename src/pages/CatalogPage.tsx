import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ChevronDown } from 'lucide-react'
import { useProducts, useBrands } from '../hooks/useApi'
import { mapApiProduct } from '../lib/mappers'
import ProductCard from '../components/ProductCard'
import SupportCTA from '../components/SupportCTA'

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU') + ' \u20BD'
}

const ITEMS_PER_PAGE = 8

export default function CatalogPage() {
  const [searchParams] = useSearchParams()
  const brandFromUrl = searchParams.get('brand')
  const searchFromUrl = searchParams.get('search')
  const genderFromUrl = searchParams.get('gender')

  const [activeBrand, setActiveBrand] = useState<string | null>(brandFromUrl)
  const [page, setPage] = useState(1)
  const [sortOpen, setSortOpen] = useState(false)
  const [sortBy, setSortBy] = useState<'popular' | 'price_asc' | 'price_desc' | 'new'>('popular')

  const { data: brandsData } = useBrands()
  const brands = brandsData || []

  const { data, isLoading } = useProducts({
    brand: activeBrand || undefined,
    search: searchFromUrl || undefined,
    gender: genderFromUrl || undefined,
    sort: sortBy,
    page: 1,
    pageSize: page * ITEMS_PER_PAGE,
  })

  const products = (data?.data || []).map(mapApiProduct)
  const total = data?.meta?.pagination?.total || 0
  const hasMore = products.length < total

  const sortLabels: Record<string, string> = {
    popular: 'Популярные',
    price_asc: 'Дешевле',
    price_desc: 'Дороже',
    new: 'Новинки',
  }

  return (
    <>
      <Helmet>
        <title>Каталог — SNYKERS</title>
      </Helmet>

      {/* ===== MOBILE — Figma: 360_каталог ===== */}
      <div className="lg:hidden px-[10px] pt-[30px]">
        {/* Title — Figma: Roboto 40px #121212, lowercase */}
        <h1 className="font-roboto text-[40px] font-normal text-[#121212] leading-[47px]">
          {searchFromUrl ? `«${searchFromUrl}»` : 'каталог'}
        </h1>

        {/* Brand filters — Figma: horizontal scroll, Arimo 11px #18191d, underline below */}
        <div className="overflow-x-auto scrollbar-hide mt-[17px]">
          <div className="flex gap-[14px] min-w-max">
            <button
              onClick={() => setActiveBrand(null)}
              className={`font-arimo text-[11px] whitespace-nowrap transition ${
                !activeBrand ? 'text-[#18191d] font-bold' : 'text-[#18191d]'
              }`}
            >
              Все
            </button>
            {brands.map((brand) => (
              <button
                key={brand.id}
                onClick={() => setActiveBrand(activeBrand === brand.slug ? null : brand.slug)}
                className={`font-arimo text-[11px] whitespace-nowrap transition ${
                  activeBrand === brand.slug ? 'text-[#18191d] font-bold' : 'text-[#18191d]'
                }`}
              >
                {brand.name}
              </button>
            ))}
          </div>
        </div>
        <div className="h-[1px] bg-[#18191d] mt-[10px]" />

        {/* Filters row — Figma: Размер, Модель, Бренд, Сортировать */}
        <div className="flex items-center gap-[10px] mt-[10px] mb-[15px]">
          {['Размер', 'Модель', 'Бренд'].map((label) => (
            <button key={label} className="flex items-center gap-[3px]">
              <span className="font-arimo text-[9px] text-[#858585]">{label}</span>
              <ChevronDown size={8} className="text-[#858585]" />
            </button>
          ))}
          <div className="ml-auto relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-[3px]"
            >
              <span className="font-arimo text-[9px] text-[#858585]">Сортировать:</span>
              <span className="font-arimo text-[9px] text-[#18191d]">{sortLabels[sortBy]}</span>
              <ChevronDown size={8} className={`text-[#18191d] transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full mt-2 bg-white border border-[#c2c2c2] rounded-[10px] z-20 min-w-[140px] overflow-hidden shadow-lg">
                {(Object.entries(sortLabels) as [string, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => {
                      setSortBy(key as 'popular' | 'price_asc' | 'price_desc' | 'new')
                      setSortOpen(false)
                    }}
                    className={`block w-full text-left text-[11px] px-4 py-2 hover:bg-[#f5f5f5] transition ${
                      sortBy === key ? 'font-bold text-[#18191d]' : 'text-[#858585]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Product grid — Figma: 2 cols, cards 142x160, gap 18px horiz, 20px vert */}
        {isLoading ? (
          <div className="grid grid-cols-2 gap-x-[18px] gap-y-[20px]">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i}>
                <div className="w-full aspect-[142/99] animate-pulse bg-[#e5e5e5] rounded-[5px]" />
                <div className="bg-white p-[6px]">
                  <div className="h-[7px] w-[60%] animate-pulse bg-[#e5e5e5] rounded-[3px] mb-[6px]" />
                  <div className="h-[5px] w-[80%] animate-pulse bg-[#e5e5e5] rounded-[3px] mb-[4px]" />
                  <div className="h-[5px] w-[40%] animate-pulse bg-[#e5e5e5] rounded-[3px]" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-roboto text-[13px] text-[#8f8f8f]">Товары не найдены</p>
          </div>
        ) : (
          <>
          <p className="font-arimo text-[10px] text-[#858585] mb-[10px]">Найдено {total} товаров</p>
          <div className="grid grid-cols-2 gap-x-[18px] gap-y-[20px]">
            {products.map((product) => (
              <Link key={product.id} to={`/product/${product.slug}`} className="block">
                {/* Image — Figma: 142x99, fill */}
                <div className="relative w-full aspect-[142/99] overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.badge && product.badge !== 'none' && (
                    <span className="absolute top-[4px] left-[4px] bg-[#ff5a00] text-white text-[8px] px-[6px] py-[2px] rounded-[3px] font-bold uppercase">
                      {product.badge === 'new' ? 'NEW' : product.badge === 'hit' ? 'HIT' : product.badge === 'last_size' ? 'ПОСЛЕДНИЙ' : product.badge}
                    </span>
                  )}
                </div>
                {/* Info area — Figma: white bg, 142x61 */}
                <div className="bg-white p-[6px]">
                  {/* Color swatches — Figma: 11.5px circles */}
                  {product.colors.length > 0 && (
                    <div className="flex gap-[4px] mb-[6px]">
                      {product.colors.slice(0, 5).map((color, idx) => (
                        <div
                          key={idx}
                          className="w-[11.5px] h-[11.5px] rounded-full"
                          style={{ backgroundColor: color.hex }}
                        />
                      ))}
                    </div>
                  )}
                  {/* Brand — Figma: Arimo Bold 7px */}
                  <p className="font-arimo font-bold text-[7px] text-[#18191d] leading-[7px]">
                    {product.brand}
                  </p>
                  {/* Name — Figma: Arimo Bold 4.48px */}
                  <p className="font-arimo font-bold text-[5px] text-[#18191d] leading-[6px] mt-[2px]">
                    {product.name}
                  </p>
                  {/* Price — Figma: Arimo Bold 5px */}
                  <p className="font-arimo font-bold text-[5px] text-[#18191d] leading-[4px] mt-[4px]">
                    ОТ {formatPrice(product.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          </>
        )}

        {/* Pagination — Figma: "БОЛЬШЕ МОДЕЛЕЙ" Arimo 12px underlined, page numbers */}
        {hasMore && (
          <div className="flex flex-col items-center mt-[30px] gap-[15px]">
            <button
              onClick={() => setPage((p) => p + 1)}
              className="font-arimo text-[12px] text-[#121212]"
            >
              <span className="border-b border-[#121212]">БОЛЬШЕ МОДЕЛЕЙ</span>
            </button>
            <div className="flex items-center gap-[20px]">
              <span className="font-roboto text-[13px] text-[#121212]">1</span>
              <span className="font-roboto text-[13px] text-[#cbcbcb]">2</span>
              <span className="font-roboto text-[13px] text-[#cbcbcb]">3</span>
            </div>
          </div>
        )}
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden lg:block max-w-[1856px] mx-auto px-8 pt-8">
        <h1 className="font-arimo font-normal text-[30px] uppercase text-[#2e2e2e] mb-6">
          {searchFromUrl ? `Результаты поиска: «${searchFromUrl}»` : 'КАТАЛОГ'}
        </h1>

        <div className="flex gap-6 overflow-x-auto scrollbar-hide mb-6 pb-2">
          <button
            onClick={() => setActiveBrand(null)}
            className={`font-arimo text-[16px] uppercase whitespace-nowrap pb-1 transition ${
              !activeBrand ? 'text-[#2e2e2e] border-b-2 border-[#2e2e2e] font-bold' : 'text-[#8f8f8f]'
            }`}
          >
            Все
          </button>
          {brands.map((brand) => (
            <button
              key={brand.id}
              onClick={() => setActiveBrand(activeBrand === brand.slug ? null : brand.slug)}
              className={`font-arimo text-[16px] uppercase whitespace-nowrap pb-1 transition ${
                activeBrand === brand.slug ? 'text-[#2e2e2e] border-b-2 border-[#2e2e2e] font-bold' : 'text-[#8f8f8f]'
              }`}
            >
              {brand.name}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-end mb-6">
          <div className="relative">
            <button onClick={() => setSortOpen(!sortOpen)} className="flex items-center gap-2 text-[14px]">
              <span className="text-[#8f8f8f]">Сортировка:</span>
              <span className="text-[#2e2e2e] font-bold">{sortLabels[sortBy]}</span>
              <ChevronDown size={14} className={`text-[#2e2e2e] transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full mt-2 bg-white border border-[#c2c2c2] rounded-[15px] z-20 min-w-[200px] overflow-hidden shadow-lg">
                {(Object.entries(sortLabels) as [string, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => {
                      setSortBy(key as 'popular' | 'price_asc' | 'price_desc' | 'new')
                      setSortOpen(false)
                    }}
                    className={`block w-full text-left text-[14px] px-5 py-3 hover:bg-[#f5f5f5] transition ${
                      sortBy === key ? 'font-bold text-[#2e2e2e]' : 'text-[#5b5c5d]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i}>
                <div className="w-full aspect-[4/3] animate-pulse bg-[#e5e5e5] rounded-[5px]" />
                <div className="mt-3">
                  <div className="h-[14px] w-[50%] animate-pulse bg-[#e5e5e5] rounded-[3px] mb-[8px]" />
                  <div className="h-[12px] w-[75%] animate-pulse bg-[#e5e5e5] rounded-[3px] mb-[6px]" />
                  <div className="h-[12px] w-[35%] animate-pulse bg-[#e5e5e5] rounded-[3px]" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[16px] text-[#8f8f8f]">Товары не найдены</p>
          </div>
        ) : (
          <>
            <p className="text-[14px] text-[#8f8f8f] mb-4">Найдено {total} товаров</p>
            <div className="grid grid-cols-4 gap-5">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}

        {hasMore && (
          <div className="flex flex-col items-center mt-10 mb-12 gap-4">
            <button
              onClick={() => setPage((p) => p + 1)}
              className="text-[#2e2e2e] text-[14px] uppercase tracking-wider underline underline-offset-4 hover:opacity-70 transition"
            >
              БОЛЬШЕ МОДЕЛЕЙ
            </button>
          </div>
        )}
      </div>

      <SupportCTA />
    </>
  )
}
