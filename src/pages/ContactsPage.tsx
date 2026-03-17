import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useSiteConfig } from '../hooks/useApi'
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react'

export default function ContactsPage() {
  const { data: config } = useSiteConfig()

  return (
    <>
      <Helmet>
        <title>Контакты — SNYKERS</title>
        <meta name="description" content="Контакты интернет-магазина SNYKERS. Свяжитесь с нами по телефону, в Telegram или WhatsApp." />
      </Helmet>

      <div className="max-w-[1856px] mx-auto px-4 lg:px-8 pt-[24px] lg:pt-[48px] pb-[60px]">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[11px] lg:text-[13px] font-roboto text-[#8f8f8f] mb-[24px] lg:mb-[40px]">
          <Link to="/" className="hover:text-[#2e2e2e] transition">Главная</Link>
          <span>/</span>
          <span className="text-[#2e2e2e]">Контакты</span>
        </div>

        <h1 className="text-[24px] lg:text-[40px] font-bold uppercase text-[#2e2e2e] mb-[32px] lg:mb-[48px]">
          КОНТАКТЫ
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] lg:gap-[40px]">
          {/* Contact Cards */}
          <div className="space-y-[16px] lg:space-y-[24px]">
            {config?.phone && (
              <a href={`tel:${config.phone.replace(/[^+\d]/g, '')}`} className="flex items-start gap-[16px] border border-[#d9d9d9] rounded-[10px] p-[20px] lg:p-[30px] hover:border-[#2e2e2e] transition">
                <Phone size={24} className="text-[#2e2e2e] shrink-0 mt-[2px]" />
                <div>
                  <div className="text-[14px] lg:text-[16px] font-bold text-[#8f8f8f] mb-[4px]">Телефон</div>
                  <div className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e]">{config.phone}</div>
                </div>
              </a>
            )}

            {config?.telegram && (
              <a href={`https://t.me/${config.telegram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-[16px] border border-[#d9d9d9] rounded-[10px] p-[20px] lg:p-[30px] hover:border-[#2e2e2e] transition">
                <MessageCircle size={24} className="text-[#2e2e2e] shrink-0 mt-[2px]" />
                <div>
                  <div className="text-[14px] lg:text-[16px] font-bold text-[#8f8f8f] mb-[4px]">Telegram</div>
                  <div className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e]">{config.telegram}</div>
                </div>
              </a>
            )}

            {config?.whatsapp && (
              <a href={`https://wa.me/${config.whatsapp.replace(/[^+\d]/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-[16px] border border-[#d9d9d9] rounded-[10px] p-[20px] lg:p-[30px] hover:border-[#2e2e2e] transition">
                <MessageCircle size={24} className="text-[#2e2e2e] shrink-0 mt-[2px]" />
                <div>
                  <div className="text-[14px] lg:text-[16px] font-bold text-[#8f8f8f] mb-[4px]">WhatsApp</div>
                  <div className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e]">{config.whatsapp}</div>
                </div>
              </a>
            )}

            {config?.address && (
              <div className="flex items-start gap-[16px] border border-[#d9d9d9] rounded-[10px] p-[20px] lg:p-[30px]">
                <MapPin size={24} className="text-[#2e2e2e] shrink-0 mt-[2px]" />
                <div>
                  <div className="text-[14px] lg:text-[16px] font-bold text-[#8f8f8f] mb-[4px]">Адрес</div>
                  <div className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e]">{config.address}</div>
                </div>
              </div>
            )}

            {config?.working_hours && (
              <div className="flex items-start gap-[16px] border border-[#d9d9d9] rounded-[10px] p-[20px] lg:p-[30px]">
                <Clock size={24} className="text-[#2e2e2e] shrink-0 mt-[2px]" />
                <div>
                  <div className="text-[14px] lg:text-[16px] font-bold text-[#8f8f8f] mb-[4px]">Режим работы</div>
                  <div className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e]">{config.working_hours}</div>
                </div>
              </div>
            )}

            {/* Fallback if no config data */}
            {!config?.phone && !config?.telegram && !config?.whatsapp && (
              <div className="space-y-[16px] lg:space-y-[24px]">
                <div className="flex items-start gap-[16px] border border-[#d9d9d9] rounded-[10px] p-[20px] lg:p-[30px]">
                  <MessageCircle size={24} className="text-[#2e2e2e] shrink-0 mt-[2px]" />
                  <div>
                    <div className="text-[14px] lg:text-[16px] font-bold text-[#8f8f8f] mb-[4px]">Telegram</div>
                    <div className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e]">Напишите нам</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Side - Info */}
          <div className="space-y-[24px]">
            <div className="bg-[#f0f0f0] rounded-[10px] p-[20px] lg:p-[30px]">
              <h2 className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e] mb-[12px]">
                Служба поддержки
              </h2>
              <p className="text-[13px] lg:text-[15px] text-[#5b5c5d] leading-[22px]">
                Наши менеджеры помогут вам с выбором размера, оформлением заказа и ответят на любые вопросы. Среднее время ответа — 15 минут.
              </p>
            </div>

            <div className="bg-[#f0f0f0] rounded-[10px] p-[20px] lg:p-[30px]">
              <h2 className="text-[16px] lg:text-[20px] font-bold text-[#2e2e2e] mb-[12px]">
                Консультация по товару
              </h2>
              <p className="text-[13px] lg:text-[15px] text-[#5b5c5d] leading-[22px]">
                Не уверены в выборе? Свяжитесь с нами — поможем подобрать идеальную пару и расскажем всё о товаре.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
