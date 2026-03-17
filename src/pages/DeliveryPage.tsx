import { Helmet } from 'react-helmet-async'
import { ArrowUpRight } from 'lucide-react'
import SupportCTA from '../components/SupportCTA'

export default function DeliveryPage() {
  return (
    <>
      <Helmet>
        <title>Доставка — SNYKERS</title>
        <meta name="description" content="Условия доставки интернет-магазина SNYKERS. Доставка по Москве и России." />
      </Helmet>

      {/* ===== MOBILE ===== */}
      <div className="lg:hidden px-[10px] pt-[30px] pb-[40px]">
        <div className="flex items-center justify-between">
          <h1 className="font-lora text-[20px] font-normal text-[#18191d]">
            Информация для покупателя
          </h1>
          <ArrowUpRight size={20} className="text-[#18191d]" />
        </div>
        <div className="h-[1px] bg-[#5b5c5d] mt-[10px] mb-[30px]" />

        <section className="mb-[30px]">
          <h2 className="font-arimo text-[18px] text-[#18191d] mb-[12px]">
            Доставка по Москве и ближайшему Подмосковью
          </h2>
          <div className="font-arimo text-[14px] text-[#5b5c5d] leading-[22px] space-y-[10px]">
            <p>Стоимость доставки — 500 ₽.</p>
            <p>Доставка в отдалённые районы (за МКАД, Новая Москва и удалённое Подмосковье) — 1 000 ₽.</p>
            <p>Доставка осуществляется в течение 1–2 рабочих дней после подтверждения заказа. Точные сроки уточняйте у менеджера.</p>
          </div>
        </section>

        <section className="mb-[30px]">
          <h2 className="font-arimo text-[18px] text-[#18191d] mb-[12px]">
            Самовывоз в Москве
          </h2>
          <div className="font-arimo text-[14px] text-[#5b5c5d] leading-[22px] space-y-[10px]">
            <p>Самовывоз — бесплатно.</p>
            <p>Адрес: ул. Щипок, 18с1 (м. Серпуховская / Павелецкая).</p>
            <p>Время работы пункта выдачи уточняйте у менеджера при оформлении заказа.</p>
          </div>
        </section>

        <section>
          <h2 className="font-arimo text-[18px] text-[#18191d] mb-[12px]">
            Доставка по России
          </h2>
          <div className="font-arimo text-[14px] text-[#5b5c5d] leading-[22px] space-y-[10px]">
            <p>Доставка по России осуществляется через транспортную компанию СДЭК.</p>
            <p>Стоимость и сроки доставки рассчитываются индивидуально в зависимости от региона. Менеджер сообщит точную стоимость после оформления заказа.</p>
            <p>Трек-номер для отслеживания предоставляется после отправки.</p>
          </div>
        </section>
      </div>

      {/* ===== DESKTOP — Figma: 1920_доставка ===== */}
      <div className="hidden lg:block max-w-[1856px] mx-auto px-8 pt-[48px] pb-[60px]">
        <div className="flex items-center justify-between">
          <h1 className="font-lora text-[30px] font-normal text-[#18191d]">
            Информация для покупателя
          </h1>
          <ArrowUpRight size={28} className="text-[#18191d]" />
        </div>
        <div className="h-[1px] bg-[#5b5c5d] mt-[16px] mb-[50px]" />

        <section className="mb-[50px]">
          <h2 className="font-arimo text-[30px] font-normal text-[#18191d] mb-[20px]">
            Доставка по Москве и ближайшему Подмосковью
          </h2>
          <div className="font-arimo text-[30px] font-normal text-[#5b5c5d] leading-[36px] space-y-[16px]">
            <p>Стоимость доставки — 500 ₽.</p>
            <p>Доставка в отдалённые районы (за МКАД, Новая Москва и удалённое Подмосковье) — 1 000 ₽.</p>
            <p>Доставка осуществляется в течение 1–2 рабочих дней после подтверждения заказа. Точные сроки уточняйте у менеджера.</p>
          </div>
        </section>

        <section className="mb-[50px]">
          <h2 className="font-arimo text-[30px] font-normal text-[#18191d] mb-[20px]">
            Самовывоз в Москве
          </h2>
          <div className="font-arimo text-[30px] font-normal text-[#5b5c5d] leading-[36px] space-y-[16px]">
            <p>Самовывоз — бесплатно.</p>
            <p>Адрес: ул. Щипок, 18с1 (м. Серпуховская / Павелецкая).</p>
            <p>Время работы пункта выдачи уточняйте у менеджера при оформлении заказа.</p>
          </div>
        </section>

        <section>
          <h2 className="font-arimo text-[30px] font-normal text-[#18191d] mb-[20px]">
            Доставка по России
          </h2>
          <div className="font-arimo text-[30px] font-normal text-[#5b5c5d] leading-[36px] space-y-[16px]">
            <p>Доставка по России осуществляется через транспортную компанию СДЭК.</p>
            <p>Стоимость и сроки доставки рассчитываются индивидуально в зависимости от региона. Менеджер сообщит точную стоимость после оформления заказа.</p>
            <p>Трек-номер для отслеживания предоставляется после отправки.</p>
          </div>
        </section>
      </div>

      <SupportCTA />
    </>
  )
}
