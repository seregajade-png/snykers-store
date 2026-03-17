import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Minus, Plus, X } from 'lucide-react'
import { useCartStore } from '../stores/cartStore'
import { useProducts } from '../hooks/useApi'
import { mapApiProduct } from '../lib/mappers'
import { api } from '../lib/api'
import ProductGrid from '../components/ProductGrid'
import SupportCTA from '../components/SupportCTA'

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU') + ' \u20BD'
}

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCartStore()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    street: '',
    house: '',
    entrance: '',
  })

  const [deliveryMethod, setDeliveryMethod] = useState('moscow_free')
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [consent, setConsent] = useState(false)
  const [paymentConsent, setPaymentConsent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const { data: productsData } = useProducts({ is_featured: true, pageSize: 4 })
  const popularProducts = (productsData?.data || []).map(mapApiProduct)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const discount = 1000
  const deliveryCost =
    deliveryMethod === 'moscow_free' ? 0 : deliveryMethod === 'moscow_mkad' ? 300 : 500
  const total = totalPrice() - discount + deliveryCost

  // Empty cart state
  if (items.length === 0) {
    return (
      <>
        <Helmet>
          <title>Корзина — SNYKERS</title>
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>

        {/* ===== MOBILE EMPTY ===== */}
        <div className="lg:hidden px-[10px] pt-[30px]">
          <h1 className="font-arimo text-[40px] font-normal text-[#121212] leading-[46px]">
            корзина
          </h1>
          <div className="py-[100px] text-center">
            <p className="font-arimo text-[20px] text-[#18191d] font-normal">
              Ваша корзина пуста
            </p>
          </div>
        </div>

        {/* ===== DESKTOP EMPTY ===== */}
        <div className="hidden lg:block max-w-[1856px] mx-auto px-8 pt-8">
          <h1 className="font-arimo text-[14px] font-normal uppercase text-[#2e2e2e] tracking-wider mb-8">
            КОРЗИНА
          </h1>
          <div className="py-20 text-center">
            <h2 className="font-arimo font-bold text-[30px] uppercase text-[#2e2e2e] mb-4">
              ВАША КОРЗИНА ПУСТА
            </h2>
            <p className="text-[14px] text-[#8f8f8f] mb-8">
              Добавьте товары из каталога
            </p>
            <Link
              to="/catalog"
              className="inline-block border border-[#2e2e2e] text-[#2e2e2e] px-8 py-3 text-[14px] uppercase tracking-wider hover:bg-[#2e2e2e] hover:text-white transition rounded-[5px]"
            >
              ПЕРЕЙТИ В КАТАЛОГ
            </Link>
          </div>
        </div>

        <div className="mt-[50px] lg:mt-12">
          <ProductGrid products={popularProducts} title="ПОПУЛЯРНЫЕ МОДЕЛИ" />
        </div>

        <SupportCTA />
      </>
    )
  }

  // Figma radio button component
  const RadioOption = ({
    name,
    value,
    checked,
    onChange,
    label,
    description,
  }: {
    name: string
    value: string
    checked: boolean
    onChange: (v: string) => void
    label: string
    description?: string
  }) => (
    <label className="flex items-start gap-[12px] cursor-pointer py-[14px]">
      <div
        className={`w-[16px] h-[16px] rounded-full border flex-shrink-0 flex items-center justify-center mt-[2px] ${
          checked ? 'border-[#121212]' : 'border-[#969696]'
        }`}
        onClick={() => onChange(value)}
      >
        {checked && <div className="w-[10px] h-[10px] rounded-full bg-[#121212]" />}
      </div>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      <div>
        <span className="font-roboto text-[13px] text-[#121212] leading-[16px]">{label}</span>
        {description && (
          <p className="font-arimo text-[14px] text-[#969696] leading-[18px] mt-[4px]">
            {description}
          </p>
        )}
      </div>
    </label>
  )

  // Figma checkbox component
  const Checkbox = ({
    checked,
    onChange,
    label,
  }: {
    checked: boolean
    onChange: (v: boolean) => void
    label: string
  }) => (
    <label className="flex items-start gap-[10px] cursor-pointer">
      <div
        className={`w-[16px] h-[16px] rounded-[3px] border flex-shrink-0 flex items-center justify-center mt-[1px] ${
          checked ? 'bg-[#121212] border-[#121212]' : 'border-[#969696]'
        }`}
        onClick={() => onChange(!checked)}
      >
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <span className="font-arimo text-[12px] text-[#969696] leading-[15px]">{label}</span>
    </label>
  )

  // Figma input style
  const inputClass =
    'w-full h-[51px] border border-[#969696] rounded-[5px] px-[16px] font-arimo text-[14px] text-[#121212] outline-none focus:border-[#121212] transition placeholder:text-[#969696] placeholder:font-arimo placeholder:text-[14px]'

  // Filled cart state
  return (
    <>
      <Helmet>
        <title>{`Корзина (${items.length}) — SNYKERS`}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="max-w-[1856px] mx-auto px-4 lg:px-8 pt-8 pb-16">
        <div className="flex flex-col lg:flex-row gap-[40px] lg:gap-[60px]">
          {/* Left: Cart items — Figma: "Состав заказа", full width left side */}
          <div className="flex-1">
            <h1 className="font-arimo text-[30px] font-normal text-[#18191d] leading-[35px] mb-[60px]">
              СОСТАВ ЗАКАЗА
            </h1>

            <div className="flex flex-col gap-[60px]">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.color}-${item.sizeRu}`}
                  className="flex gap-[40px] relative"
                >
                  {/* Image — Figma: 325x185 */}
                  <Link
                    to={`/product/${item.slug}`}
                    className="flex-shrink-0 w-[325px] h-[185px] bg-white rounded-[10px] overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain p-4"
                    />
                  </Link>

                  {/* Info + Quantity — Figma: brand 20px bold, name 13px bold, size 14px Inter */}
                  <div className="flex flex-col justify-between flex-1 min-w-0 py-[4px]">
                    <div>
                      <p className="font-arimo font-bold text-[20px] text-[#18191d] leading-[20px]">
                        {item.brand}
                      </p>
                      <Link
                        to={`/product/${item.slug}`}
                        className="font-arimo font-bold text-[13px] text-[#18191d] leading-[19px] block hover:opacity-70 transition mt-[6px]"
                      >
                        {item.name}
                      </Link>
                      <p className="text-[14px] text-[#18191d] mt-[6px] leading-[22px]">
                        {item.sizeEu ? `${item.sizeEu} EU` : `RU ${item.sizeRu}`}
                        {item.sizeEu ? ` / ${item.sizeRu} RU` : ''}
                      </p>
                    </div>

                    {/* Quantity controls — Figma: minus | box | plus */}
                    <div className="flex items-center gap-[10px]">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.color, item.sizeRu, item.quantity - 1)
                        }
                        className="hover:opacity-70 transition"
                      >
                        <Minus size={20} className="text-[#000000]" />
                      </button>
                      <div className="w-[65px] h-[46px] border border-[#000000] rounded-[8px] flex items-center justify-center">
                        <span className="text-[24px] text-[#000000] font-normal" style={{ fontFamily: 'Jost, sans-serif' }}>
                          {item.quantity}
                        </span>
                      </div>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.color, item.sizeRu, item.quantity + 1)
                        }
                        className="hover:opacity-70 transition"
                      >
                        <Plus size={20} className="text-[#000000]" />
                      </button>
                    </div>
                  </div>

                  {/* Price — Figma: Arimo Bold 28px, right-aligned, bottom */}
                  <div className="flex flex-col items-end justify-end pb-[4px]">
                    <span className="font-arimo font-bold text-[28px] text-[#18191d] leading-[19px]">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>

                  {/* Remove X — Figma: 23x23, top-right */}
                  <button
                    onClick={() => removeItem(item.id, item.color, item.sizeRu)}
                    className="absolute top-[8px] right-0 text-[#18191d] hover:opacity-70 transition"
                  >
                    <X size={23} strokeWidth={1.5} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Checkout form — Figma: 610px wide */}
          <div className="w-full lg:w-[610px] lg:flex-shrink-0">
            <h2 className="font-arimo text-[30px] font-normal text-[#18191d] leading-[35px] mb-[30px]">
              ОФОРМЛЕНИЕ ЗАКАЗА
            </h2>

            {/* Доставка — Figma: Arimo 400 20px #121212 */}
            <div className="mb-[30px]">
              <h3 className="font-arimo text-[20px] font-normal text-[#121212] leading-[23px]">
                ДОСТАВКА
              </h3>
              <div className="h-[1px] bg-[#cbcbcb] mt-[12px]" />

              <RadioOption
                name="delivery"
                value="moscow_free"
                checked={deliveryMethod === 'moscow_free'}
                onChange={setDeliveryMethod}
                label="БЕСПЛАТНАЯ ДОСТАВКА ПО МОСКВЕ В ПРЕДЕЛАХ МКАД"
                description="1-2 дня, бесплатно"
              />
              <div className="h-[1px] bg-[#cbcbcb]" />

              <RadioOption
                name="delivery"
                value="moscow_mkad"
                checked={deliveryMethod === 'moscow_mkad'}
                onChange={setDeliveryMethod}
                label="ДОСТАВКА ПО МОСКВЕ ЗА МКАД"
                description="1-3 дня, 300 ₽"
              />
              <div className="h-[1px] bg-[#cbcbcb]" />

              <RadioOption
                name="delivery"
                value="russia"
                checked={deliveryMethod === 'russia'}
                onChange={setDeliveryMethod}
                label="ДОСТАВКА ПО РОССИИ"
                description="3-7 дней, 500 ₽"
              />
              <div className="h-[1px] bg-[#cbcbcb]" />
            </div>

            {/* Контактные данные — Figma: Arimo 400 20px #121212 */}
            <div className="mb-[30px]">
              <h3 className="font-arimo text-[20px] font-normal text-[#121212] leading-[23px] mb-[16px]">
                КОНТАКТНЫЕ ДАННЫЕ
              </h3>
              <div className="flex flex-col gap-[12px]">
                <input
                  type="text"
                  name="name"
                  placeholder="Имя и Фамилия"
                  value={form.name}
                  onChange={handleInputChange}
                  className={inputClass}
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Телефон"
                  value={form.phone}
                  onChange={handleInputChange}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Данные для доставки — Figma: Roboto 400 20px #121212 */}
            <div className="mb-[30px]">
              <h3 className="font-roboto text-[20px] font-normal text-[#121212] leading-[23px] mb-[16px]">
                ДАННЫЕ ДЛЯ ДОСТАВКИ
              </h3>
              <div className="grid grid-cols-2 gap-[12px]">
                <input
                  type="text"
                  name="city"
                  placeholder="Город*"
                  value={form.city}
                  onChange={handleInputChange}
                  className={inputClass}
                />
                <input
                  type="text"
                  name="street"
                  placeholder="Улица*"
                  value={form.street}
                  onChange={handleInputChange}
                  className={inputClass}
                />
                <input
                  type="text"
                  name="house"
                  placeholder="Дом*"
                  value={form.house}
                  onChange={handleInputChange}
                  className={inputClass}
                />
                <input
                  type="text"
                  name="entrance"
                  placeholder="Подъезд*"
                  value={form.entrance}
                  onChange={handleInputChange}
                  className={inputClass}
                />
              </div>
              <div className="mt-[16px]">
                <Checkbox
                  checked={consent}
                  onChange={setConsent}
                  label="Согласие на обработку персональных данных*"
                />
              </div>
            </div>

            {/* Способы оплаты — Figma: Roboto 400 20px #121212 */}
            <div className="mb-[30px]">
              <h3 className="font-roboto text-[20px] font-normal text-[#121212] leading-[23px]">
                СПОСОБЫ ОПЛАТЫ
              </h3>
              <div className="h-[1px] bg-[#cbcbcb] mt-[12px]" />

              <RadioOption
                name="payment"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={setPaymentMethod}
                label="ОПЛАТА БАНКОВСКОЙ КАРТОЙ/ КЮАРКОД"
              />
              <div className="h-[1px] bg-[#cbcbcb]" />

              <div className="mt-[16px]">
                <Checkbox
                  checked={paymentConsent}
                  onChange={setPaymentConsent}
                  label="Нажимая на кнопку вы соглашаетесь с условиями обработки персональных данных, а также с условиями продажи*"
                />
              </div>
            </div>

            {/* Summary box — Figma: border #000000, radius 10px, ~30px padding */}
            <div className="border border-[#000000] rounded-[10px] p-[30px]">
              <div className="flex items-center justify-between mb-[16px]">
                <span className="font-arimo text-[18px] font-normal text-[#484848]">ОБЩАЯ СУММА</span>
                <span className="font-arimo text-[22px] font-normal text-[#484848]">
                  {formatPrice(totalPrice())}
                </span>
              </div>
              <div className="flex items-center justify-between mb-[16px]">
                <span className="font-arimo text-[18px] font-normal text-[#484848]">СУММА СКИДКИ</span>
                <span className="font-arimo text-[22px] font-normal text-[#484848]">
                  -{formatPrice(discount)}
                </span>
              </div>
              {deliveryCost > 0 && (
                <div className="flex items-center justify-between mb-[16px]">
                  <span className="font-arimo text-[18px] font-normal text-[#484848]">ДОСТАВКА</span>
                  <span className="font-arimo text-[22px] font-normal text-[#484848]">
                    {formatPrice(deliveryCost)}
                  </span>
                </div>
              )}
              <div className="h-[1px] bg-[#cbcbcb] my-[16px]" />
              <div className="flex items-center justify-between">
                <span className="font-arimo text-[24px] font-bold text-[#484848]">ИТОГО</span>
                <span className="font-arimo text-[24px] font-bold text-[#484848]">
                  {formatPrice(Math.max(0, total))}
                </span>
              </div>
            </div>

            {/* Submit button — Figma: 610x60px, dark bg, white text */}
            <button
              onClick={() => {
                const newErrors: Record<string, string> = {}
                if (!form.name.trim()) newErrors.name = 'Введите имя'
                if (!form.phone.trim()) newErrors.phone = 'Введите телефон'
                if (!form.city.trim()) newErrors.city = 'Введите город'
                if (!form.street.trim()) newErrors.street = 'Введите улицу'
                if (!consent) newErrors.consent = 'Необходимо согласие'

                if (Object.keys(newErrors).length > 0) {
                  setErrors(newErrors)
                  return
                }

                setSubmitting(true)
                setSubmitError('')

                const address = [form.city, form.street, form.house, form.entrance]
                  .filter(Boolean)
                  .join(', ')

                api
                  .submitOrder({
                    customer_name: form.name.trim(),
                    customer_phone: form.phone.trim(),
                    delivery_type: deliveryMethod,
                    delivery_address: address,
                    comment: '',
                    items: items.map((item) => ({
                      product_id: item.id,
                      slug: item.slug,
                      name: item.name,
                      size: item.sizeRu,
                      color: item.color,
                      quantity: item.quantity,
                      price: item.price,
                    })),
                  })
                  .then(() => {
                    clearCart()
                    navigate('/order/success')
                  })
                  .catch((err) => {
                    setSubmitError(err?.message || 'Ошибка при оформлении заказа')
                    setSubmitting(false)
                  })
              }}
              disabled={submitting}
              className="w-full h-[60px] bg-[#18191d] text-white font-arimo text-[20px] font-normal mt-[20px] hover:bg-[#2e2e2e] transition rounded-[5px] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'ОФОРМЛЯЕМ...' : 'ПОДТВЕРДИТЬ ЗАКАЗ'}
            </button>
            {Object.keys(errors).length > 0 && (
              <p className="text-[#ff5a00] font-arimo text-[12px] mt-[8px]">Заполните обязательные поля</p>
            )}
            {submitError && (
              <p className="text-[#ff5a00] font-arimo text-[12px] mt-[8px]">{submitError}</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-12">
        <SupportCTA />
      </div>
    </>
  )
}
