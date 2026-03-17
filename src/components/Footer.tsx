import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer>
      {/* ===== MOBILE — Figma: 320x358, bg #5b5c5d ===== */}
      <div className="lg:hidden bg-[#5b5c5d] px-[10px] pt-[24px] pb-[24px] mt-[50px]">
        <div className="flex gap-[112px]">
          <div className="flex flex-col">
            <span className="font-roboto text-[13px] text-white leading-[15px]">КАТАЛОГ</span>
            <div className="flex flex-col gap-[8px] mt-[20px]">
              {['Распродажа', 'Новинки', 'Мужское', 'Женское'].map((item) => (
                <Link key={item} to="/catalog" className="font-roboto text-[11px] text-[#969696] leading-[13px]">
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <span className="font-roboto text-[13px] text-white leading-[15px]">ПОМОЩЬ</span>
            <div className="flex flex-col gap-[10px] mt-[20px]">
              {[
                { label: 'Условия доставки', to: '/delivery' },
                { label: 'Способы оплаты', to: '/delivery' },
                { label: 'Обмен и возврат', to: '/returns' },
                { label: 'Как выбрать размер', to: '/size-guide' },
                { label: 'О компании', to: '/about' },
                { label: 'Контакты', to: '/contacts' },
              ].map((item) => (
                <Link key={item.label} to={item.to} className="font-roboto text-[11px] text-[#969696] leading-[13px]">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-[30px]">
          <div className="h-[1px] bg-[#969696]" />
        </div>

        <div className="flex flex-col gap-[10px] mt-[20px]">
          <Link to="/privacy" className="font-roboto text-[11px] text-[#969696] leading-[13px]">
            Политика конфиденциальности
          </Link>
          <Link to="/offer" className="font-roboto text-[11px] text-[#969696] leading-[13px]">
            Договор оферты
          </Link>
        </div>
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden lg:block bg-[#2e2e2e] mt-12">
        <div className="max-w-[1856px] mx-auto px-8 py-16">
          <div className="grid grid-cols-4 gap-16">
            <div className="flex flex-col gap-5">
              <h3 className="font-bold text-[24px] text-white">КАТАЛОГ</h3>
              <div className="flex flex-col">
                {['Распродажа', 'Новинки', 'Мужское', 'Женское'].map((item) => (
                  <Link key={item} to="/catalog" className="font-bold text-[16px] text-white leading-[32px] hover:opacity-70 transition">
                    {item}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <h3 className="font-bold text-[20px] text-white">ПОМОЩЬ</h3>
              <div className="flex flex-col">
                {[
                  { label: 'Условия доставки', to: '/delivery' },
                  { label: 'Способы оплаты', to: '/delivery' },
                  { label: 'Обмен и возврат', to: '/returns' },
                  { label: 'Как выбрать размер', to: '/size-guide' },
                  { label: 'О компании', to: '/about' },
                  { label: 'Контакты', to: '/contacts' },
                ].map((item) => (
                  <Link key={item.label} to={item.to} className="font-bold text-[15px] text-white leading-[30px] hover:opacity-70 transition">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <h3 className="font-bold text-[22px] text-white leading-[22px]">
                СЛУЖБА<br />ПОДДЕРЖКИ
              </h3>
              <a href="https://t.me/" className="font-bold text-[15px] text-white leading-[30px] hover:opacity-70 transition">
                Телеграмм
              </a>
            </div>

            <div className="flex flex-col gap-6">
              <p className="font-bold text-[16px] text-white leading-[19px]">
                Остались вопросы? Оставьте свой номер телефона и мы свяжемся с вами
              </p>
              <div className="flex items-center border border-[#ebebeb] rounded-[5px] overflow-hidden">
                <input
                  type="tel"
                  placeholder="+7 (999) 999-99-99"
                  className="flex-1 bg-transparent text-[14px] font-bold text-[#ebebeb] px-4 py-3 outline-none placeholder:text-[#ebebeb]"
                />
                <button className="px-4 py-3 text-[#ebebeb] hover:text-white transition">
                  <ArrowRight size={20} />
                </button>
              </div>
              <label className="flex items-start gap-2 cursor-pointer">
                <input type="checkbox" className="mt-1 accent-white" />
                <span className="font-bold text-[10px] text-[#ebebeb] leading-[12px]">
                  Я согласен с политикой конфиденциальности и даю согласие на обработку персональных данных
                </span>
              </label>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white flex gap-[80px]">
            <Link to="/privacy" className="font-bold text-[22px] text-[#8f8f8f] hover:text-white transition">
              Политика конфиденциальности
            </Link>
            <Link to="/offer" className="font-bold text-[22px] text-[#8f8f8f] hover:text-white transition">
              Договор оферты
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
