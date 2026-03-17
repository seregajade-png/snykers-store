import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Heart } from 'lucide-react'
import { useCartStore } from '../stores/cartStore'
import { useWishlistStore } from '../stores/wishlistStore'
import { useProducts } from '../hooks/useApi'
import { mapApiProduct } from '../lib/mappers'
import ProductGrid from '../components/ProductGrid'
import SupportCTA from '../components/SupportCTA'

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU') + ' \u20BD'
}

export default function WishlistPage() {
  const { items, removeItem, totalItems } = useWishlistStore()
  const addToCart = useCartStore((s) => s.addItem)

  const { data: productsData } = useProducts({ is_featured: true, pageSize: 4 })
  const popularProducts = (productsData?.data || []).map(mapApiProduct)
  const allProducts = (productsData?.data || []).map(mapApiProduct)

  const handleAddToCart = (item: (typeof items)[0]) => {
    const product = allProducts.find((p) => p.id === item.id)
    const firstAvailableSize = product?.sizes.find((s) => s.inStock)

    addToCart({
      id: item.id,
      slug: item.slug,
      name: item.name,
      brand: item.brand,
      image: item.image,
      price: item.price,
      color: item.colors[0]?.name || 'Default',
      sizeRu: firstAvailableSize?.ru || '',
      sizeEu: firstAvailableSize?.eu || '',
      quantity: 1,
      addedAt: new Date().toISOString(),
    })
  }

  return (
    <>
      <Helmet>
        <title>Избранное — SNYKERS</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* ===== MOBILE ===== */}
      <div className="lg:hidden px-[10px] pt-[30px]">
        {/* Title — Figma: "избраное" Arimo 40px #121212 */}
        <h1 className="font-arimo text-[40px] font-normal text-[#121212] leading-[46px]">
          избраное
        </h1>

        {items.length === 0 ? (
          /* Empty state — Figma: "Ваше избранное пусто" Arimo 20px #18191d, centered */
          <div className="py-[100px] text-center">
            <p className="font-arimo text-[20px] text-[#18191d] font-normal">
              Ваше избранное пусто
            </p>
          </div>
        ) : (
          /* Wishlist grid — Figma: 2 cols, cards 142x160 */
          <>
            <div className="grid grid-cols-2 gap-[16px] mt-[20px]">
              {items.map((item) => (
                <Link key={item.id} to={`/product/${item.slug}`} className="block">
                  {/* Image — Figma: 142x99 */}
                  <div className="relative w-full aspect-[142/99] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Info area — Figma: white bg, 142x60 */}
                  <div className="bg-white p-[6px]">
                    {/* Color swatches — Figma: 11.5px circles */}
                    {item.colors.length > 0 && (
                      <div className="flex gap-[4px] mb-[6px]">
                        {item.colors.slice(0, 5).map((color, idx) => (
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
                      {item.brand}
                    </p>
                    {/* Name — Figma: Arimo Bold 4.48px */}
                    <p className="font-arimo font-bold text-[5px] text-[#18191d] leading-[6px] mt-[2px]">
                      {item.name}
                    </p>
                    {/* Price — Figma: Arimo Bold 5px */}
                    <p className="font-arimo font-bold text-[5px] text-[#18191d] leading-[4px] mt-[4px]">
                      ОТ {formatPrice(item.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination — Figma: "БОЛЬШЕ МОДЕЛЕЙ" Arimo 12px underlined, page numbers */}
            <div className="flex flex-col items-center mt-[30px] gap-[15px]">
              <span className="font-arimo text-[12px] text-[#121212]">
                <span className="border-b border-[#121212]">БОЛЬШЕ МОДЕЛЕЙ</span>
              </span>
              <div className="flex gap-[20px]">
                <span className="font-roboto text-[13px] text-[#121212]">1</span>
                <span className="font-roboto text-[13px] text-[#cbcbcb]">2</span>
                <span className="font-roboto text-[13px] text-[#cbcbcb]">3</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden lg:block max-w-[1856px] mx-auto px-8 pt-8">
        <h1 className="font-arimo text-[14px] font-normal uppercase text-[#2e2e2e] tracking-wider mb-8">
          ИЗБРАНОЕ
        </h1>

        {items.length === 0 ? (
          <div className="py-20 text-center">
            <h2 className="font-arimo font-bold text-[30px] uppercase text-[#2e2e2e] mb-4">
              ВАШЕ ИЗБРАННОЕ ПУСТО
            </h2>
            <p className="text-[14px] text-[#8f8f8f] mb-8">
              Добавляйте понравившиеся товары в избранное, чтобы не потерять их
            </p>
            <Link
              to="/catalog"
              className="inline-block border border-[#2e2e2e] text-[#2e2e2e] px-8 py-3 text-[14px] uppercase tracking-wider hover:bg-[#2e2e2e] hover:text-white transition rounded-[5px]"
            >
              ПЕРЕЙТИ В КАТАЛОГ
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-5">
            {items.map((item) => (
              <div key={item.id} className="group">
                <Link to={`/product/${item.slug}`} className="block">
                  <div className="relative bg-white rounded-[15px] overflow-hidden aspect-square mb-3">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-300" />
                    <button
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); removeItem(item.id) }}
                      className="absolute top-3 right-3 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center"
                    >
                      <Heart size={16} className="fill-[#ff5a00] stroke-[#ff5a00]" />
                    </button>
                  </div>
                  <div className="px-[29px] pb-[35px]">
                    <p className="text-[12px] text-[#8f8f8f] uppercase tracking-wider">{item.brand}</p>
                    <h3 className="text-[14px] text-[#2e2e2e] font-medium truncate mt-1">{item.name}</h3>
                    <p className="text-[14px] text-[#2e2e2e] font-bold mt-1">{formatPrice(item.price)}</p>
                  </div>
                </Link>
                {item.colors.length > 1 && (
                  <div className="flex gap-1 px-[29px] mb-3">
                    {item.colors.slice(0, 5).map((color, idx) => (
                      <div key={idx} className="w-4 h-4 rounded-full border border-[#c2c2c2]" style={{ backgroundColor: color.hex }} title={color.name} />
                    ))}
                  </div>
                )}
                <div className="px-[29px]">
                  <button onClick={() => handleAddToCart(item)} className="bg-[#ff5a00] text-white w-full py-3 text-[12px] uppercase tracking-wider font-bold hover:bg-[#e65100] transition rounded-[5px]">
                    ДОБАВИТЬ В КОРЗИНУ
                  </button>
                  <button onClick={() => removeItem(item.id)} className="text-[12px] text-[#8f8f8f] underline text-center mt-2 cursor-pointer block w-full hover:text-[#2e2e2e] transition">
                    Убрать
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-[50px] lg:mt-12">
        <ProductGrid products={popularProducts} title="ПОПУЛЯРНЫЕ МОДЕЛИ" />
      </div>

      <SupportCTA />
    </>
  )
}
