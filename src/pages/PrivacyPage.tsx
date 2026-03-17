import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useSiteConfig } from '../hooks/useApi'

export default function PrivacyPage() {
  const { data: config } = useSiteConfig()

  return (
    <>
      <Helmet>
        <title>Политика конфиденциальности — SNYKERS</title>
        <meta name="description" content="Политика конфиденциальности интернет-магазина SNYKERS. Обработка и защита персональных данных." />
      </Helmet>

      <div className="max-w-[1856px] mx-auto px-4 lg:px-8 pt-[24px] lg:pt-[48px] pb-[60px]">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[11px] lg:text-[13px] font-roboto text-[#8f8f8f] mb-[24px] lg:mb-[40px]">
          <Link to="/" className="hover:text-[#2e2e2e] transition">Главная</Link>
          <span>/</span>
          <span className="text-[#2e2e2e]">Политика конфиденциальности</span>
        </div>

        <h1 className="text-[24px] lg:text-[40px] font-bold uppercase text-[#2e2e2e] mb-[32px] lg:mb-[48px]">
          ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ
        </h1>

        {config?.privacy_policy ? (
          <div
            className="text-[13px] lg:text-[15px] text-[#5b5c5d] leading-[22px] lg:leading-[26px] space-y-[16px]"
            dangerouslySetInnerHTML={{ __html: config.privacy_policy }}
          />
        ) : (
          <div className="text-[13px] lg:text-[15px] text-[#5b5c5d] leading-[22px] lg:leading-[26px] space-y-[24px]">
            <section>
              <h2 className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e] mb-[12px]">1. Общие положения</h2>
              <p>Настоящая политика конфиденциальности определяет порядок обработки и защиты персональных данных пользователей интернет-магазина SNYKERS.</p>
              <p className="mt-[8px]">Используя сайт, вы соглашаетесь с условиями данной политики конфиденциальности.</p>
            </section>

            <section>
              <h2 className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e] mb-[12px]">2. Собираемые данные</h2>
              <p>При оформлении заявки мы собираем следующие данные:</p>
              <ul className="list-disc pl-[20px] mt-[8px] space-y-[4px]">
                <li>Имя</li>
                <li>Номер телефона</li>
                <li>Адрес доставки</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e] mb-[12px]">3. Цели обработки данных</h2>
              <p>Персональные данные используются исключительно для:</p>
              <ul className="list-disc pl-[20px] mt-[8px] space-y-[4px]">
                <li>Обработки и выполнения заказов</li>
                <li>Связи с покупателем для подтверждения заказа</li>
                <li>Доставки товаров по указанному адресу</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e] mb-[12px]">4. Защита данных</h2>
              <p>Мы принимаем необходимые организационные и технические меры для защиты персональных данных от несанкционированного доступа, изменения, раскрытия или уничтожения.</p>
            </section>

            <section>
              <h2 className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e] mb-[12px]">5. Передача данных третьим лицам</h2>
              <p>Мы не передаём персональные данные третьим лицам, за исключением случаев, предусмотренных законодательством РФ, а также для целей доставки заказа (курьерские службы).</p>
            </section>

            <section>
              <h2 className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e] mb-[12px]">6. Cookies и аналитика</h2>
              <p>Сайт использует cookies для корректной работы корзины и избранного (localStorage). Мы также используем сервисы аналитики для улучшения качества обслуживания.</p>
            </section>

            <section>
              <h2 className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e] mb-[12px]">7. Права пользователя</h2>
              <p>Вы имеете право запросить удаление ваших персональных данных, связавшись с нами через контактные данные, указанные на сайте.</p>
            </section>
          </div>
        )}
      </div>
    </>
  )
}
