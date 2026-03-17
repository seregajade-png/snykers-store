import { useState } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Search } from 'lucide-react'
import { useSearch } from '../hooks/useApi'
import { mapApiProduct } from '../lib/mappers'
import ProductCard from '../components/ProductCard'
import SupportCTA from '../components/SupportCTA'
import { getImageUrl } from '../lib/api'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const query = searchParams.get('q') || ''

  const [inputValue, setInputValue] = useState(query)
  const [page, setPage] = useState(1)

  const { data, isLoading } = useSearch(query, page)

  const products = (data?.products || []).map(mapApiProduct)
  const brands = data?.brands || []
  const total = data?.total || 0
  const pageCount = data?.pageCount || 1
  const hasMore = page < pageCount

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim().length >= 2) {
      setPage(1)
      navigate(`/search?q=${encodeURIComponent(inputValue.trim())}`)
    }
  }

  return (
    <>
      <Helmet>
        <title>{query ? `Поиск: ${query} — SNYKERS` : 'Поиск — SNYKERS'}</title>
      </Helmet>

      {/* ===== MOBILE ===== */}
      <div className="lg:hidden px-[10px] pt-[12px]">
        {/* Breadcrumbs — Roboto 11px #2f2f2f */}
        <div className="font-roboto text-[11px] text-[#2f2f2f] leading-[13px] mb-[13px]">
          <Link to="/">главная</Link>
          <span className="mx-[4px]">/</span>
          <span>поиск</span>
        </div>

        {/* Search input */}
        <form onSubmit={handleSearch} className="relative mb-[20px]">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Поиск по сайту..."
            className="w-full h-[40px] border border-[#cbcbcb] px-[13px] pr-[40px] font-roboto text-[13px] text-[#121212] placeholder:text-[#8f8f8f] outline-none focus:border-[#121212] transition"
          />
          <button type="submit" className="absolute right-[12px] top-1/2 -translate-y-1/2">
            <Search size={16} className="text-[#8f8f8f]" />
          </button>
        </form>

        {/* Title — Roboto 40px #121212, lowercase */}
        <h1 className="font-roboto text-[40px] font-normal text-[#121212] leading-[47px]">
          поиск
        </h1>

        {query && (
          <p className="font-arimo text-[13px] text-[#5b5c5d] mt-[8px]">
            Результаты поиска по запросу: &laquo;{query}&raquo;
          </p>
        )}

        <div className="h-[1px] bg-[#18191d] mt-[17px] mb-[20px]" />

        {isLoading ? (
          <div className="text-center py-20">
            <p className="font-roboto text-[13px] text-[#8f8f8f]">Загрузка...</p>
          </div>
        ) : !query || query.length < 2 ? (
          <div className="text-center py-20">
            <p className="font-roboto text-[13px] text-[#8f8f8f]">
              Введите запрос для поиска (минимум 2 символа)
            </p>
          </div>
        ) : total === 0 ? (
          <div className="text-center py-20">
            <p className="font-roboto text-[16px] text-[#121212] mb-[10px]">Ничего не найдено</p>
            <p className="font-arimo text-[13px] text-[#8f8f8f] leading-[18px]">
              Попробуйте изменить запрос или посмотрите наш{' '}
              <Link to="/catalog" className="text-[#ff5a00] underline">каталог</Link>
            </p>
          </div>
        ) : (
          <>
            {/* Brand pills */}
            {brands.length > 0 && (
              <div className="flex flex-wrap gap-[8px] mb-[20px]">
                {brands.map((brand) => (
                  <Link
                    key={brand.id}
                    to={`/catalog?brand=${brand.slug}`}
                    className="flex items-center gap-[6px] h-[32px] px-[12px] bg-[#f5f5f5] rounded-full font-arimo text-[11px] text-[#121212] hover:bg-[#ebebeb] transition"
                  >
                    {brand.logo && (
                      <img
                        src={getImageUrl(brand.logo)}
                        alt={brand.name}
                        className="w-[16px] h-[16px] object-contain"
                      />
                    )}
                    {brand.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Products grid — 2 cols mobile */}
            <div className="grid grid-cols-2 gap-x-[18px] gap-y-[20px]">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Load more */}
            {hasMore && (
              <div className="flex flex-col items-center mt-[30px] gap-[15px]">
                <button
                  onClick={() => setPage((p) => p + 1)}
                  className="font-arimo text-[12px] text-[#121212]"
                >
                  <span className="border-b border-[#121212]">БОЛЬШЕ МОДЕЛЕЙ</span>
                </button>
                <div className="flex items-center gap-[20px]">
                  {Array.from({ length: Math.min(pageCount, 5) }, (_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setPage(i + 1)}
                      className={`font-roboto text-[13px] ${
                        page === i + 1 ? 'text-[#121212]' : 'text-[#cbcbcb]'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden lg:block max-w-[1856px] mx-auto px-8 pt-8">
        {/* Breadcrumbs — 12px #8f8f8f uppercase */}
        <div className="text-[12px] text-[#8f8f8f] uppercase tracking-wider mb-6">
          <Link to="/" className="hover:text-[#2e2e2e] transition">Главная</Link>
          <span className="mx-1">/</span>
          <span className="text-[#2e2e2e]">Поиск</span>
        </div>

        {/* Search input */}
        <form onSubmit={handleSearch} className="relative max-w-[600px] mb-8">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Поиск по сайту..."
            className="w-full h-[50px] border border-[#c2c2c2] px-5 pr-[50px] text-[15px] text-[#2e2e2e] placeholder:text-[#8f8f8f] rounded-[5px] outline-none focus:border-[#2e2e2e] transition"
          />
          <button type="submit" className="absolute right-[16px] top-1/2 -translate-y-1/2">
            <Search size={20} className="text-[#8f8f8f] hover:text-[#2e2e2e] transition" />
          </button>
        </form>

        {/* Title */}
        <h1 className="font-arimo font-normal text-[30px] uppercase text-[#2e2e2e] mb-2">
          {query ? `Результаты поиска` : 'Поиск'}
        </h1>

        {query && (
          <p className="text-[16px] text-[#5b5c5d] mb-6">
            По запросу &laquo;{query}&raquo; {total > 0 ? `найдено ${total} товаров` : 'ничего не найдено'}
          </p>
        )}

        {isLoading ? (
          <div className="text-center py-20">
            <p className="text-[16px] text-[#8f8f8f]">Загрузка...</p>
          </div>
        ) : !query || query.length < 2 ? (
          <div className="text-center py-20">
            <p className="text-[16px] text-[#8f8f8f]">
              Введите запрос для поиска (минимум 2 символа)
            </p>
          </div>
        ) : total === 0 ? (
          <div className="text-center py-20">
            <p className="text-[22px] font-bold text-[#2e2e2e] mb-4">Ничего не найдено</p>
            <p className="text-[16px] text-[#8f8f8f] mb-6">
              Попробуйте изменить запрос или посмотрите наш каталог
            </p>
            <Link
              to="/catalog"
              className="inline-block bg-[#ff5a00] text-white text-[14px] uppercase tracking-wider px-8 py-3 rounded-[5px] hover:bg-[#e65100] transition"
            >
              Перейти в каталог
            </Link>
          </div>
        ) : (
          <>
            {/* Brand pills */}
            {brands.length > 0 && (
              <div className="flex flex-wrap gap-[10px] mb-8">
                {brands.map((brand) => (
                  <Link
                    key={brand.id}
                    to={`/catalog?brand=${brand.slug}`}
                    className="flex items-center gap-[8px] h-[40px] px-[16px] bg-[#f5f5f5] rounded-full font-arimo text-[14px] text-[#2e2e2e] hover:bg-[#ebebeb] transition"
                  >
                    {brand.logo && (
                      <img
                        src={getImageUrl(brand.logo)}
                        alt={brand.name}
                        className="w-[20px] h-[20px] object-contain"
                      />
                    )}
                    {brand.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Products grid — 4 cols desktop */}
            <div className="grid grid-cols-4 gap-5">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Load more */}
            {hasMore && (
              <div className="flex flex-col items-center mt-10 mb-12 gap-4">
                <button
                  onClick={() => setPage((p) => p + 1)}
                  className="text-[#2e2e2e] text-[14px] uppercase tracking-wider underline underline-offset-4 hover:opacity-70 transition"
                >
                  БОЛЬШЕ МОДЕЛЕЙ
                </button>
                <div className="flex items-center gap-[16px]">
                  {Array.from({ length: Math.min(pageCount, 5) }, (_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setPage(i + 1)}
                      className={`text-[14px] transition ${
                        page === i + 1
                          ? 'text-[#2e2e2e] font-bold'
                          : 'text-[#8f8f8f] hover:text-[#2e2e2e]'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <SupportCTA />
    </>
  )
}
