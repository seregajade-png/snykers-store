import { Helmet } from 'react-helmet-async'
import { ArrowUpRight } from 'lucide-react'
import SupportCTA from '../components/SupportCTA'

export default function ReturnsPage() {
  return (
    <>
      <Helmet>
        <title>Возврат — SNYKERS</title>
        <meta name="description" content="Условия возврата товаров в интернет-магазине SNYKERS. Возврат в течение 7 дней." />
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

        <section>
          <h2 className="font-arimo text-[18px] text-[#18191d] mb-[12px]">
            Возврат
          </h2>
          <div className="font-arimo text-[14px] text-[#5b5c5d] leading-[22px] space-y-[10px]">
            <p>Вы можете вернуть товар надлежащего качества в течение 7 дней с момента получения, если он не был в употреблении, сохранены его товарный вид, потребительские свойства, пломбы и фабричные ярлыки.</p>
            <p>Товар должен быть возвращён в оригинальной упаковке (коробке) в том же состоянии, в котором был получен.</p>
            <p>Возврат товара осуществляется в соответствии со ст. 26.1 Закона РФ «О защите прав потребителей».</p>
            <p>Для оформления возврата свяжитесь с нашим менеджером — он подскажет дальнейшие действия.</p>
          </div>
        </section>
      </div>

      {/* ===== DESKTOP — Figma: 1920_возврат ===== */}
      <div className="hidden lg:block max-w-[1856px] mx-auto px-8 pt-[48px] pb-[60px]">
        <div className="flex items-center justify-between">
          <h1 className="font-lora text-[30px] font-normal text-[#18191d]">
            Информация для покупателя
          </h1>
          <ArrowUpRight size={28} className="text-[#18191d]" />
        </div>
        <div className="h-[1px] bg-[#5b5c5d] mt-[16px] mb-[50px]" />

        <section>
          <h2 className="font-arimo text-[30px] font-normal text-[#18191d] mb-[20px]">
            Возврат
          </h2>
          <div className="font-arimo text-[30px] font-normal text-[#5b5c5d] leading-[36px] space-y-[16px]">
            <p>Вы можете вернуть товар надлежащего качества в течение 7 дней с момента получения, если он не был в употреблении, сохранены его товарный вид, потребительские свойства, пломбы и фабричные ярлыки.</p>
            <p>Товар должен быть возвращён в оригинальной упаковке (коробке) в том же состоянии, в котором был получен.</p>
            <p>Возврат товара осуществляется в соответствии со ст. 26.1 Закона РФ «О защите прав потребителей».</p>
            <p>Для оформления возврата свяжитесь с нашим менеджером — он подскажет дальнейшие действия.</p>
          </div>
        </section>
      </div>

      <SupportCTA />
    </>
  )
}
