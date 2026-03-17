import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useSiteConfig } from '../hooks/useApi'

export default function AboutPage() {
  const { data: config } = useSiteConfig()

  return (
    <>
      <Helmet>
        <title>О компании — SNYKERS</title>
        <meta name="description" content="Интернет-магазин оригинальных брендовых кроссовок и одежды SNYKERS. Только подлинные товары с гарантией." />
      </Helmet>

      <div className="max-w-[1856px] mx-auto px-4 lg:px-8 pt-[24px] lg:pt-[48px] pb-[60px]">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[11px] lg:text-[13px] font-roboto text-[#8f8f8f] mb-[24px] lg:mb-[40px]">
          <Link to="/" className="hover:text-[#2e2e2e] transition">Главная</Link>
          <span>/</span>
          <span className="text-[#2e2e2e]">О компании</span>
        </div>

        <h1 className="text-[24px] lg:text-[40px] font-bold uppercase text-[#2e2e2e] mb-[32px] lg:mb-[48px]">
          О КОМПАНИИ
        </h1>

        {config?.about_text ? (
          <div
            className="text-[13px] lg:text-[15px] text-[#5b5c5d] leading-[22px] lg:leading-[26px] space-y-[16px]"
            dangerouslySetInnerHTML={{ __html: config.about_text }}
          />
        ) : (
          <div className="space-y-[40px] lg:space-y-[60px]">
            <section>
              <div className="text-[14px] lg:text-[16px] text-[#5b5c5d] leading-[24px] lg:leading-[28px] space-y-[16px] max-w-[800px]">
                <p>
                  SNYKERS — интернет-магазин оригинальных брендовых кроссовок и одежды. Мы работаем напрямую с официальными поставщиками и гарантируем подлинность каждого товара.
                </p>
                <p>
                  Наша миссия — сделать оригинальную брендовую обувь и одежду доступной. Мы тщательно отбираем каждую модель и следим за последними трендами, чтобы предложить вам лучший выбор.
                </p>
              </div>
            </section>

            {/* Advantages */}
            <section>
              <h2 className="text-[18px] lg:text-[28px] font-bold uppercase text-[#2e2e2e] mb-[20px] lg:mb-[32px]">
                НАШИ ПРЕИМУЩЕСТВА
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] lg:gap-[24px]">
                {[
                  { title: 'Оригинальная продукция', desc: 'Работаем только с проверенными поставщиками. Гарантия подлинности на каждый товар.' },
                  { title: 'Бесплатная доставка', desc: 'Бесплатная курьерская доставка по Москве в пределах МКАД.' },
                  { title: 'Примерка при получении', desc: 'Вы можете примерить товар перед оплатой при курьерской доставке по Москве.' },
                  { title: 'Возврат 7 дней', desc: 'Если товар не подошёл — вернём деньги в течение 7 дней.' },
                ].map((item) => (
                  <div key={item.title} className="border border-[#d9d9d9] rounded-[10px] p-[20px] lg:p-[30px]">
                    <div className="text-[14px] lg:text-[18px] font-bold text-[#2e2e2e] mb-[8px]">
                      {item.title}
                    </div>
                    <p className="text-[13px] lg:text-[15px] text-[#5b5c5d] leading-[20px] lg:leading-[24px]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </>
  )
}
