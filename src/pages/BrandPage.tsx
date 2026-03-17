import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useBrand, useProducts } from '../hooks/useApi'
import { mapApiProduct } from '../lib/mappers'
import ProductCard from '../components/ProductCard'
import SupportCTA from '../components/SupportCTA'
import { getImageUrl } from '../lib/api'

export default function BrandPage() {
  const { slug } = useParams<{ slug: string }>()

  const { data: brand, isLoading: brandLoading } = useBrand(slug || '')
  const { data: productsData, isLoading: productsLoading } = useProducts({
    brand: slug,
    pageSize: 100,
  })

  const products = (productsData?.data || []).map(mapApiProduct)
  const isLoading = brandLoading || productsLoading

  if (isLoading) {
    return (
      <div className="max-w-[1856px] mx-auto px-[10px] lg:px-8 py-20 text-center">
        <p className="text-[16px] text-[#8f8f8f]">Загрузка...</p>
      </div>
    )
  }

  if (!brand) {
    return (
      <div className="max-w-[1856px] mx-auto px-[10px] lg:px-8 py-20 text-center">
        <h1 className="text-[30px] font-bold text-[#2e2e2e] mb-4">Бренд не найден</h1>
        <Link to="/catalog" className="text-[14px] text-[#ff5a00] underline uppercase tracking-wider">
          Вернуться в каталог
        </Link>
      </div>
    )
  }

  const heroDesktop = getImageUrl(brand.hero_image)
  const heroMobile = getImageUrl(brand.hero_image_mob)

  return (
    <>
      <Helmet>
        <title>{brand.seo_title || `${brand.name} — SNYKERS`}</title>
        {brand.seo_desc && <meta name="description" content={brand.seo_desc} />}
      </Helmet>

      {/* ===== MOBILE ===== */}
      <div className="lg:hidden px-[10px] pt-[12px]">
        {/* Breadcrumbs — Roboto 11px #2f2f2f */}
        <div className="font-roboto text-[11px] text-[#2f2f2f] leading-[13px] mb-[13px]">
          <Link to="/">главная</Link>
          <span className="mx-[4px]">/</span>
          <Link to="/catalog">бренды</Link>
          <span className="mx-[4px]">/</span>
          <span>{brand.name}</span>
        </div>

        {/* Hero image — mobile */}
        {(heroMobile || heroDesktop) && (
          <div className="w-full aspect-[360/180] rounded-[5px] overflow-hidden mb-[20px]">
            <img
              src={heroMobile || heroDesktop}
              alt={brand.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Brand name — Roboto 40px #121212, lowercase */}
        <h1 className="font-roboto text-[40px] font-normal text-[#121212] leading-[47px]">
          {brand.name.toLowerCase()}
        </h1>

        {/* Description */}
        {brand.description && (
          <p className="font-arimo text-[13px] text-[#5b5c5d] leading-[18px] mt-[12px]">
            {brand.description}
          </p>
        )}

        {/* Separator */}
        <div className="h-[1px] bg-[#18191d] mt-[17px] mb-[20px]" />

        {/* Products grid — 2 cols mobile */}
        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-roboto text-[13px] text-[#8f8f8f]">Товары не найдены</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-[18px] gap-y-[20px]">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden lg:block max-w-[1856px] mx-auto px-8 pt-4">
        {/* Breadcrumbs — 12px #8f8f8f uppercase */}
        <div className="text-[12px] text-[#8f8f8f] uppercase tracking-wider mb-6">
          <Link to="/" className="hover:text-[#2e2e2e] transition">Главная</Link>
          <span className="mx-1">/</span>
          <Link to="/catalog" className="hover:text-[#2e2e2e] transition">Бренды</Link>
          <span className="mx-1">/</span>
          <span className="text-[#2e2e2e]">{brand.name}</span>
        </div>

        {/* Hero banner — full width */}
        {heroDesktop && (
          <div className="w-full aspect-[1856/400] rounded-[15px] overflow-hidden mb-8">
            <img
              src={heroDesktop}
              alt={brand.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Brand name */}
        <h1 className="font-arimo font-normal text-[30px] uppercase text-[#2e2e2e] mb-3">
          {brand.name}
        </h1>

        {/* Description */}
        {brand.description && (
          <p className="text-[16px] text-[#5b5c5d] leading-relaxed max-w-[800px] mb-8">
            {brand.description}
          </p>
        )}

        {/* Products grid — 4 cols desktop */}
        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[16px] text-[#8f8f8f]">Товары не найдены</p>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      <SupportCTA />
    </>
  )
}
