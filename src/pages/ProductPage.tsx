import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Plus,
  Minus,
  MessageCircle,
} from 'lucide-react'
import { useProduct, useProducts } from '../hooks/useApi'
import { mapApiProduct } from '../lib/mappers'
import { useCartStore } from '../stores/cartStore'
import { useWishlistStore } from '../stores/wishlistStore'
import ProductGrid from '../components/ProductGrid'
import SupportCTA from '../components/SupportCTA'

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU') + ' ₽'
}

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const addToCart = useCartStore((s) => s.addItem)
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } =
    useWishlistStore()

  const { data: apiProduct, isLoading } = useProduct(slug || '')
  const product = apiProduct ? mapApiProduct(apiProduct) : null

  const { data: relatedData } = useProducts(
    product ? { brand: apiProduct?.brand?.slug, pageSize: 4 } : undefined
  )
  const relatedProducts = (relatedData?.data || [])
    .map(mapApiProduct)
    .filter((p) => p.slug !== slug)
    .slice(0, 4)

  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [activeColorIndex, setActiveColorIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [sizeDropdownOpen, setSizeDropdownOpen] = useState(false)
  const [openAccordion, setOpenAccordion] = useState<string | null>(null)
  const [addedToCart, setAddedToCart] = useState(false)
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({})
  const [sizeSystem, setSizeSystem] = useState<'eu' | 'ru' | 'us'>('eu')

  if (isLoading) {
    return (
      <div className="max-w-[1856px] mx-auto px-[10px] lg:px-8 py-20 text-center">
        <p className="text-[16px] text-[#8f8f8f]">Загрузка...</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="max-w-[1856px] mx-auto px-[10px] lg:px-8 py-20 text-center">
        <h1 className="text-[30px] font-bold text-[#2e2e2e] mb-4">Товар не найден</h1>
        <Link to="/catalog" className="text-[14px] text-[#ff5a00] underline uppercase tracking-wider">
          Вернуться в каталог
        </Link>
      </div>
    )
  }

  const currentColor = product.colors[activeColorIndex]
  const allImages =
    currentColor && currentColor.images.length > 0
      ? currentColor.images
      : product.images

  const inWishlist = isInWishlist(product.id)
  const selectedSizeObj = product.sizes.find((s) => s.eu === selectedSize)

  const handleToggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist({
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

  const handleAddToCart = () => {
    if (product.sizes.length > 0 && !selectedSize) {
      setSizeDropdownOpen(true)
      return
    }
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      image: allImages[0] || product.images[0],
      price: product.price,
      color: currentColor?.name || 'Default',
      sizeRu: selectedSizeObj?.ru || '',
      sizeEu: selectedSizeObj?.eu || selectedSize || '',
      quantity: 1,
      addedAt: new Date().toISOString(),
    })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleBuyNow = () => {
    if (product.sizes.length > 0 && !selectedSize) {
      setSizeDropdownOpen(true)
      return
    }
    handleAddToCart()
    window.location.href = '/cart'
  }

  const prevImage = () =>
    setActiveImageIndex((i) => (i === 0 ? allImages.length - 1 : i - 1))
  const nextImage = () =>
    setActiveImageIndex((i) => (i === allImages.length - 1 ? 0 : i + 1))

  const handleZoomMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomStyle({ transform: 'scale(2)', transformOrigin: `${x}% ${y}%` })
  }

  const handleZoomLeave = () => {
    setZoomStyle({})
  }

  const getSizeLabel = (size: { eu: string; ru: string; us?: string }) => {
    if (sizeSystem === 'ru') return `RU ${size.ru}`
    if (sizeSystem === 'us') return `US ${size.us || size.eu}`
    return `EU ${size.eu}`
  }

  const accordions = [
    { key: 'desc', title: 'описание', content: product.description || `${product.brand} ${product.name} — оригинальные кроссовки из последней коллекции.` },
    { key: 'size', title: 'размерная сетка', content: 'Таблица соответствий размеров EU / RU / US доступна на странице помощи.' },
    { key: 'guarantee', title: 'гарантия оригинальности', content: 'Мы гарантируем 100% оригинальность всех товаров.' },
    { key: 'delivery', title: 'доставка и оплата', content: 'Бесплатная доставка по Москве при заказе от 10 000 ₽. Доставка по России — от 300 ₽. Оплата картой онлайн или при получении.' },
    { key: 'return', title: 'возврат и обмен', content: 'Возврат в течение 7 дней с момента получения. Товар должен сохранить товарный вид и оригинальную упаковку. Обмен на другой размер — бесплатно.' },
  ]

  return (
    <>
      <Helmet>
        <title>{product.name} — SNYKERS</title>
      </Helmet>

      {/* ===== MOBILE ===== */}
      <div className="lg:hidden px-[10px] pt-[12px]">
        {/* Breadcrumbs — Figma: Roboto 11px #2f2f2f */}
        <div className="font-roboto text-[11px] text-[#2f2f2f] leading-[13px] mb-[13px]">
          <Link to="/">главная</Link>
          <span className="mx-[4px]">/</span>
          <Link to="/catalog">каталог</Link>
          <span className="mx-[4px]">/</span>
          <span>{product.brand} / {product.name}</span>
        </div>

        {/* Main image — Figma: 300x360, rounded 5, bg #f3f3f3 */}
        <div className="relative w-full aspect-[300/360] bg-[#f3f3f3] rounded-[5px] overflow-hidden">
          <img
            src={allImages[activeImageIndex]}
            alt={product.name}
            className="w-full h-full object-contain p-6"
          />
          {/* Heart — Figma: top-right */}
          <button onClick={handleToggleWishlist} className="absolute top-[10px] right-[12px] z-10">
            <Heart
              size={20}
              strokeWidth={1.5}
              className={inWishlist ? 'fill-[#ff5a00] stroke-[#ff5a00]' : 'stroke-[#2e2e2e]'}
            />
          </button>
          {/* Arrows */}
          {allImages.length > 1 && (
            <>
              <button onClick={prevImage} className="absolute left-[12px] bottom-[90px]">
                <ChevronLeft size={10} className="text-[#2e2e2e]" />
              </button>
              <button onClick={nextImage} className="absolute right-[12px] bottom-[90px]">
                <ChevronRight size={10} className="text-[#2e2e2e]" />
              </button>
            </>
          )}
        </div>

        {/* Product info — Figma: name Roboto 20px #121212, price Arimo 17px */}
        <div className="mt-[17px]">
          <h1 className="font-roboto text-[20px] text-[#121212] font-normal leading-[28px]">
            {product.brand}{'\n'}{product.name}
          </h1>
          <p className="font-arimo text-[17px] text-[#121212] mt-[14px]">
            {formatPrice(product.price)}
          </p>
        </div>

        {/* Size selector — Figma: 300x40, border #cbcbcb, Roboto 13px */}
        {product.sizes.length > 0 && (
          <div className="mt-[20px] relative">
            <button
              onClick={() => setSizeDropdownOpen(!sizeDropdownOpen)}
              className="w-full flex items-center justify-between border border-[#cbcbcb] h-[40px] px-[13px] font-roboto text-[13px] text-[#121212] rounded-[0px]"
            >
              <span className={selectedSize ? 'text-[#121212]' : 'text-[#121212]'}>
                {selectedSize ? `выберите размер — ${getSizeLabel(product.sizes.find((s) => s.eu === selectedSize)!)}` : 'выберите размер'}
              </span>
              <ChevronDown size={14} className={`transition ${sizeDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {sizeDropdownOpen && (
              <div className="absolute top-full left-0 right-0 bg-white border border-[#cbcbcb] border-t-0 z-20 p-3 shadow-lg">
                <div className="grid grid-cols-4 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size.eu}
                      onClick={() => { setSelectedSize(size.eu); setSizeDropdownOpen(false) }}
                      disabled={!size.inStock}
                      className={`py-2 text-[12px] border rounded-[3px] transition ${
                        selectedSize === size.eu
                          ? 'bg-[#18191d] text-white border-[#18191d]'
                          : size.inStock
                            ? 'border-[#cbcbcb] text-[#121212]'
                            : 'border-[#ebebeb] text-[#cbcbcb] line-through cursor-not-allowed'
                      }`}
                    >
                      {getSizeLabel(size)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Color variants — Figma: 66x78 thumbnails */}
        {product.colors.length > 0 && (
          <div className="flex gap-[12px] mt-[20px]">
            {product.colors.map((color, i) => (
              <button
                key={i}
                onClick={() => { setActiveColorIndex(i); setActiveImageIndex(0) }}
                className={`w-[66px] h-[78px] rounded-[0px] overflow-hidden border-2 transition ${
                  activeColorIndex === i ? 'border-[#121212]' : 'border-transparent'
                }`}
              >
                {color.images[0] ? (
                  <img src={color.images[0]} alt={color.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full" style={{ backgroundColor: color.hex }} />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Delivery — Figma: Arimo Bold 10px, opacity 50% */}
        <div className="flex items-center gap-[16px] mt-[10px]">
          <span className="font-arimo font-bold text-[10px] text-black/50">Доставка сегодня</span>
        </div>

        {/* Buttons — Figma: buy now 300x38 bg #18191d, heart 52x38, add to cart 242x38 bg #ff7504 */}
        <div className="mt-[10px]">
          <button
            onClick={handleBuyNow}
            className="w-full h-[38px] bg-[#18191d] text-white font-roboto text-[13px] rounded-[5px]"
          >
            купить сейчас
          </button>
          <div className="flex gap-[6px] mt-[6px]">
            <button
              onClick={handleToggleWishlist}
              className="w-[52px] h-[38px] border border-[#18191d] rounded-[5px] flex items-center justify-center flex-shrink-0"
            >
              <Heart
                size={16}
                className={inWishlist ? 'fill-[#ff5a00] stroke-[#ff5a00]' : 'stroke-[#18191d]'}
              />
            </button>
            <button
              onClick={handleAddToCart}
              className={`flex-1 h-[38px] text-white font-roboto text-[13px] rounded-[5px] transition-all duration-300 ${addedToCart ? 'bg-[#2e8b57] scale-95' : 'bg-[#ff7504] active:scale-95'}`}
            >
              {addedToCart ? '✓ ДОБАВЛЕНО' : 'ДОБАВИТЬ В КОРЗИНУ'}
            </button>
          </div>
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full h-[38px] border border-[#2e2e2e] text-[#2e2e2e] font-roboto text-[13px] rounded-[5px] mt-[6px] transition hover:bg-[#2e2e2e]/5"
          >
            <MessageCircle size={16} />
            Персональная консультация
          </a>
        </div>

        {/* Accordions — Figma: Roboto 13px #121212, separators #969696 */}
        <div className="mt-[20px]">
          {accordions.map((item) => (
            <div key={item.key}>
              <div className="h-[1px] bg-[#969696]" />
              <button
                onClick={() => setOpenAccordion(openAccordion === item.key ? null : item.key)}
                className="w-full flex items-center justify-between py-[12px]"
              >
                <span className="font-roboto text-[13px] text-[#121212]">{item.title}</span>
                {openAccordion === item.key ? (
                  <div className="w-[16px] h-[16px] flex items-center justify-center">
                    <div className="w-[16px] h-[1px] bg-[#121212]" />
                  </div>
                ) : (
                  <div className="w-[16px] h-[16px] relative flex items-center justify-center">
                    <div className="w-[16px] h-[1px] bg-[#121212]" />
                    <div className="w-[1px] h-[16px] bg-[#121212] absolute" />
                  </div>
                )}
              </button>
              {openAccordion === item.key && (
                <p className="pb-[12px] font-roboto text-[12px] text-[#5b5c5d] leading-relaxed">
                  {item.content}
                </p>
              )}
            </div>
          ))}
          <div className="h-[1px] bg-[#969696]" />
        </div>
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden lg:block max-w-[1856px] mx-auto px-8 pt-4">
        <div className="text-[12px] text-[#8f8f8f] uppercase tracking-wider mb-6">
          <Link to="/" className="hover:text-[#2e2e2e] transition">Главная</Link>
          <span className="mx-1">/</span>
          <Link to="/catalog" className="hover:text-[#2e2e2e] transition">Каталог</Link>
          <span className="mx-1">/</span>
          <span className="text-[#2e2e2e]">{product.brand} / {product.name}</span>
        </div>

        <div className="grid grid-cols-[918px_1fr] gap-[40px]">
          <div>
            <div
              className="relative bg-white rounded-[16px] overflow-hidden aspect-[918/676] mb-4 group cursor-zoom-in"
              onMouseMove={handleZoomMove}
              onMouseLeave={handleZoomLeave}
            >
              <img src={allImages[activeImageIndex]} alt={product.name} className="w-full h-full object-contain p-8 transition-transform duration-150" style={zoomStyle} />
              {allImages.length > 1 && (
                <>
                  <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white transition shadow">
                    <ChevronLeft size={18} className="text-[#2e2e2e]" />
                  </button>
                  <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white transition shadow">
                    <ChevronRight size={18} className="text-[#2e2e2e]" />
                  </button>
                </>
              )}
              <button onClick={handleToggleWishlist} className="absolute top-[24px] right-[24px] z-10">
                <Heart size={27} strokeWidth={1.5} className={inWishlist ? 'fill-[#ff5a00] stroke-[#ff5a00]' : 'stroke-[#2e2e2e]'} />
              </button>
              {product.badge && (
                <span className="absolute top-4 left-4 bg-[#ff5a00] text-white text-[12px] uppercase tracking-wider px-3 py-1 font-bold rounded-[5px]">
                  {product.badge === 'new' ? 'New' : product.badge === 'hit' ? 'Hit' : 'Last size'}
                </span>
              )}
            </div>
            <div className="flex gap-3">
              {allImages.slice(0, 5).map((img, i) => (
                <button key={i} onClick={() => setActiveImageIndex(i)} className={`w-[152px] h-[102px] bg-white rounded-[4px] overflow-hidden border-2 transition ${activeImageIndex === i ? 'border-[#2e2e2e]' : 'border-transparent'}`}>
                  <img src={img} alt="" className="w-full h-full object-contain p-2" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <span className="font-bold text-[22px] text-[#2e2e2e]">{product.brand}</span>
            <h1 className="font-bold text-[41px] text-[#2e2e2e] mt-1 leading-tight">{product.name}</h1>
            <div className="flex items-center gap-3 mt-3">
              <span className="font-bold text-[29px] text-[#2e2e2e]">{formatPrice(product.price)}</span>
              {product.oldPrice && <span className="text-[16px] text-[#8f8f8f] line-through">{formatPrice(product.oldPrice)}</span>}
            </div>

            {product.sizes.length > 0 && (
              <div className="mt-8 relative">
                <div className="flex gap-2 mb-3">
                  {(['eu', 'ru', 'us'] as const).map((sys) => (
                    <button
                      key={sys}
                      onClick={() => setSizeSystem(sys)}
                      className={`px-3 py-1 text-[12px] font-bold uppercase rounded-[3px] border transition ${
                        sizeSystem === sys
                          ? 'bg-[#2e2e2e] text-white border-[#2e2e2e]'
                          : 'border-[#c2c2c2] text-[#2e2e2e] hover:border-[#2e2e2e]'
                      }`}
                    >
                      {sys}
                    </button>
                  ))}
                </div>
                <button onClick={() => setSizeDropdownOpen(!sizeDropdownOpen)} className="w-full flex items-center justify-between border border-[#c2c2c2] px-5 py-4 text-[15px] font-bold text-[#2e2e2e] rounded-[5px]">
                  <span className={selectedSize ? 'text-[#2e2e2e]' : 'text-[#8f8f8f]'}>
                    {selectedSize ? `Выберите размер — ${getSizeLabel(product.sizes.find((s) => s.eu === selectedSize)!)}` : 'Выберите размер'}
                  </span>
                  <ChevronDown size={18} className={`transition ${sizeDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {sizeDropdownOpen && (
                  <div className="absolute top-full left-0 right-0 bg-white border border-[#c2c2c2] border-t-0 z-20 p-4 shadow-lg rounded-b-[5px]">
                    <div className="grid grid-cols-4 gap-2">
                      {product.sizes.map((size) => (
                        <button key={size.eu} onClick={() => { setSelectedSize(size.eu); setSizeDropdownOpen(false) }} disabled={!size.inStock}
                          className={`py-3 text-[14px] border rounded-[5px] transition ${selectedSize === size.eu ? 'bg-[#2e2e2e] text-white border-[#2e2e2e]' : size.inStock ? 'border-[#c2c2c2] text-[#2e2e2e] hover:border-[#2e2e2e]' : 'border-[#ebebeb] text-[#c2c2c2] line-through cursor-not-allowed'}`}
                        >
                          {getSizeLabel(size)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {product.colors.length > 0 && (
              <div className="flex gap-3 mt-6">
                {product.colors.map((color, i) => (
                  <button key={i} onClick={() => { setActiveColorIndex(i); setActiveImageIndex(0) }}
                    className={`w-[152px] h-[168px] bg-[#2e2e2e] rounded-[5px] overflow-hidden border-2 hover:border-white transition ${activeColorIndex === i ? 'border-white' : 'border-transparent'}`}
                  >
                    {color.images[0] ? (
                      <img src={color.images[0]} alt={color.name} className="w-full h-full object-cover rounded-[18px]" />
                    ) : (
                      <div className="w-full h-full rounded-[18px]" style={{ backgroundColor: color.hex }} />
                    )}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2 mt-6 text-[15px] font-bold text-[#000000]">
              <span>Доставка сегодня</span>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={handleBuyNow} className="flex-1 bg-[#2e2e2e] text-white text-[14px] uppercase py-4 rounded-[5px] hover:bg-[#1a1a1a] transition">
                КУПИТЬ СЕЙЧАС
              </button>
              <button onClick={handleToggleWishlist} className={`w-[54px] h-[54px] border rounded-[5px] flex items-center justify-center flex-shrink-0 transition ${inWishlist ? 'border-[#2e2e2e] bg-[#2e2e2e]/5' : 'border-[#c2c2c2]'}`}>
                <Heart size={22} className={inWishlist ? 'fill-[#ff5a00] stroke-[#ff5a00]' : 'stroke-[#2e2e2e]'} />
              </button>
            </div>
            <button onClick={handleAddToCart} className={`w-full text-white text-[16px] font-bold py-4 mt-3 rounded-[5px] transition-all duration-300 ${addedToCart ? 'bg-[#2e8b57] scale-[0.98]' : 'bg-[#ff5a00] hover:bg-[#e65100] active:scale-[0.98]'}`}>
              {addedToCart ? '✓ ДОБАВЛЕНО В КОРЗИНУ' : 'ДОБАВИТЬ В КОРЗИНУ'}
            </button>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full border border-[#2e2e2e] text-[#2e2e2e] text-[14px] uppercase py-4 mt-3 rounded-[5px] transition hover:bg-[#2e2e2e]/5"
            >
              <MessageCircle size={18} />
              Персональная консультация
            </a>

            <div className="mt-8 border-t border-[#000000]">
              {accordions.map((item) => (
                <div key={item.key} className="border-b border-[#000000]">
                  <button onClick={() => setOpenAccordion(openAccordion === item.key ? null : item.key)} className="w-full flex items-center justify-between py-5 text-[15px] font-bold text-[#2e2e2e]">
                    <span>{item.title}</span>
                    {openAccordion === item.key ? <Minus size={14} className="text-[#2e2e2e]" /> : <Plus size={14} className="text-[#2e2e2e]" />}
                  </button>
                  {openAccordion === item.key && <p className="pb-5 text-[14px] text-[#5b5c5d] leading-relaxed">{item.content}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="mt-[50px] lg:mt-16">
          <ProductGrid products={relatedProducts} title="Популярные модели" />
        </div>
      )}

      <SupportCTA />
    </>
  )
}
