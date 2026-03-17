import { Helmet } from 'react-helmet-async'
import { ArrowUpRight } from 'lucide-react'
import SupportCTA from '../components/SupportCTA'

export default function PaymentPage() {
  return (
    <>
      <Helmet>
        <title>Способ оплаты — SNYKERS</title>
        <meta name="description" content="Способы оплаты в интернет-магазине SNYKERS. Наличные, банковская карта, QR-код." />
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
            Наличные
          </h2>
          <div className="font-arimo text-[14px] text-[#5b5c5d] leading-[22px] space-y-[10px]">
            <p>Оплата наличными при получении заказа курьером или в пункте самовывоза.</p>
            <p>При оплате наличными действует скидка 10% на весь заказ.</p>
          </div>
        </section>

        <section className="mb-[30px]">
          <h2 className="font-arimo text-[18px] text-[#18191d] mb-[12px]">
            Банковская карта / QR-код (СБП)
          </h2>
          <div className="font-arimo text-[14px] text-[#5b5c5d] leading-[22px] space-y-[10px]">
            <p>Оплата банковской картой или по QR-коду через Систему быстрых платежей (СБП).</p>
            <p>Реквизиты для оплаты предоставляются менеджером после подтверждения заказа.</p>
          </div>
        </section>

        <section>
          <h2 className="font-arimo text-[18px] text-[#18191d] mb-[12px]">
            Общие условия
          </h2>
          <div className="font-arimo text-[14px] text-[#5b5c5d] leading-[22px] space-y-[10px]">
            <p>Оплата производится в российских рублях.</p>
            <p>Заказ считается оплаченным после поступления денежных средств на счёт продавца.</p>
          </div>
        </section>
      </div>

      {/* ===== DESKTOP — Figma: 1920_способ оплаты ===== */}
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
            Наличные
          </h2>
          <div className="font-arimo text-[30px] font-normal text-[#5b5c5d] leading-[36px] space-y-[16px]">
            <p>Оплата наличными при получении заказа курьером или в пункте самовывоза.</p>
            <p>При оплате наличными действует скидка 10% на весь заказ.</p>
          </div>
        </section>

        <section className="mb-[50px]">
          <h2 className="font-arimo text-[30px] font-normal text-[#18191d] mb-[20px]">
            Банковская карта / QR-код (СБП)
          </h2>
          <div className="font-arimo text-[30px] font-normal text-[#5b5c5d] leading-[36px] space-y-[16px]">
            <p>Оплата банковской картой или по QR-коду через Систему быстрых платежей (СБП).</p>
            <p>Реквизиты для оплаты предоставляются менеджером после подтверждения заказа.</p>
          </div>
        </section>

        <section>
          <h2 className="font-arimo text-[30px] font-normal text-[#18191d] mb-[20px]">
            Общие условия
          </h2>
          <div className="font-arimo text-[30px] font-normal text-[#5b5c5d] leading-[36px] space-y-[16px]">
            <p>Оплата производится в российских рублях.</p>
            <p>Заказ считается оплаченным после поступления денежных средств на счёт продавца.</p>
          </div>
        </section>
      </div>

      <SupportCTA />
    </>
  )
}
