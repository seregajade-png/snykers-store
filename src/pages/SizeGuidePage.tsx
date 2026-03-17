import { Helmet } from 'react-helmet-async'
import { ArrowUpRight } from 'lucide-react'
import SupportCTA from '../components/SupportCTA'

export default function SizeGuidePage() {
  return (
    <>
      <Helmet>
        <title>Как выбрать размер — SNYKERS</title>
        <meta name="description" content="Как правильно выбрать размер обуви. Инструкция по измерению стопы от SNYKERS." />
      </Helmet>

      {/* ===== MOBILE ===== */}
      <div className="lg:hidden px-[10px] pt-[30px] pb-[40px]">
        <div className="flex items-center justify-between">
          <h1 className="font-lora text-[20px] font-normal text-[#18191d]">
            Как выбрать размер
          </h1>
          <ArrowUpRight size={20} className="text-[#18191d]" />
        </div>
        <div className="h-[1px] bg-[#5b5c5d] mt-[10px] mb-[30px]" />

        <section className="mb-[30px]">
          <h2 className="font-arimo text-[18px] text-[#18191d] mb-[12px]">
            Как определить мой размер обуви?
          </h2>
          <div className="font-arimo text-[14px] text-[#5b5c5d] leading-[22px] space-y-[10px]">
            <p>Поставьте ногу на лист бумаги и обведите стопу карандашом, держа его строго вертикально. Измерьте расстояние от пятки до кончика самого длинного пальца — это и будет длина вашей стопы.</p>
            <p>Сравните полученное значение с размерной сеткой конкретного бренда. Если значение находится между двумя размерами — выбирайте больший.</p>
          </div>
          <div className="mt-[16px] w-full aspect-[16/9] rounded-[10px] overflow-hidden bg-[#f0f0f0]">
            <img src="/images/size_measure.png" alt="Как измерить стопу" className="w-full h-full object-cover" />
          </div>
        </section>

        <section className="mb-[30px]">
          <h2 className="font-arimo text-[18px] text-[#18191d] mb-[12px]">
            Как выбрать размер?
          </h2>
          <div className="font-arimo text-[14px] text-[#5b5c5d] leading-[22px] space-y-[10px]">
            <p>Размеры обуви различаются у разных брендов, поэтому мы рекомендуем ориентироваться на длину стопы в сантиметрах, а не на привычный размер.</p>
            <p>У каждого товара на сайте указана размерная сетка с соответствием EU / US / длина стельки (см). Выбирайте размер, ориентируясь на длину стельки.</p>
            <p>Если вы сомневаетесь — напишите нам, мы поможем подобрать размер.</p>
          </div>
        </section>

        <section>
          <h2 className="font-arimo text-[18px] text-[#18191d] mb-[12px]">
            Чем отличаются длина стопы и длина стельки?
          </h2>
          <div className="font-arimo text-[14px] text-[#5b5c5d] leading-[22px] space-y-[10px]">
            <p>Длина стопы — это размер вашей ноги, измеренный по инструкции выше.</p>
            <p>Длина стельки — это размер внутренней стельки обуви. Обычно длина стельки на 0,5–1 см больше длины стопы, чтобы обеспечить комфортную посадку.</p>
            <p>При выборе размера ориентируйтесь на длину стельки, указанную в карточке товара.</p>
          </div>
          <div className="mt-[16px] w-full aspect-[16/9] rounded-[10px] overflow-hidden bg-[#f0f0f0]">
            <img src="/images/size_insole.png" alt="Длина стопы и стельки" className="w-full h-full object-cover" />
          </div>
        </section>
      </div>

      {/* ===== DESKTOP — Figma: 1920_размер ===== */}
      <div className="hidden lg:block max-w-[1856px] mx-auto px-8 pt-[48px] pb-[60px]">
        <div className="flex items-center justify-between">
          <h1 className="font-lora text-[30px] font-normal text-[#18191d]">
            Как выбрать размер
          </h1>
          <ArrowUpRight size={28} className="text-[#18191d]" />
        </div>
        <div className="h-[1px] bg-[#5b5c5d] mt-[16px] mb-[50px]" />

        <section className="mb-[50px]">
          <h2 className="font-arimo text-[30px] font-normal text-[#18191d] mb-[20px]">
            Как определить мой размер обуви?
          </h2>
          <div className="font-arimo text-[30px] font-normal text-[#5b5c5d] leading-[36px] space-y-[16px]">
            <p>Поставьте ногу на лист бумаги и обведите стопу карандашом, держа его строго вертикально. Измерьте расстояние от пятки до кончика самого длинного пальца — это и будет длина вашей стопы.</p>
            <p>Сравните полученное значение с размерной сеткой конкретного бренда. Если значение находится между двумя размерами — выбирайте больший.</p>
          </div>
          <div className="mt-[30px] w-full max-w-[800px] aspect-[16/9] rounded-[15px] overflow-hidden bg-[#f0f0f0]">
            <img src="/images/size_measure.png" alt="Как измерить стопу" className="w-full h-full object-cover" />
          </div>
        </section>

        <section className="mb-[50px]">
          <h2 className="font-arimo text-[30px] font-normal text-[#18191d] mb-[20px]">
            Как выбрать размер?
          </h2>
          <div className="font-arimo text-[30px] font-normal text-[#5b5c5d] leading-[36px] space-y-[16px]">
            <p>Размеры обуви различаются у разных брендов, поэтому мы рекомендуем ориентироваться на длину стопы в сантиметрах, а не на привычный размер.</p>
            <p>У каждого товара на сайте указана размерная сетка с соответствием EU / US / длина стельки (см). Выбирайте размер, ориентируясь на длину стельки.</p>
            <p>Если вы сомневаетесь — напишите нам, мы поможем подобрать размер.</p>
          </div>
        </section>

        <section>
          <h2 className="font-arimo text-[30px] font-normal text-[#18191d] mb-[20px]">
            Чем отличаются длина стопы и длина стельки?
          </h2>
          <div className="font-arimo text-[30px] font-normal text-[#5b5c5d] leading-[36px] space-y-[16px]">
            <p>Длина стопы — это размер вашей ноги, измеренный по инструкции выше.</p>
            <p>Длина стельки — это размер внутренней стельки обуви. Обычно длина стельки на 0,5–1 см больше длины стопы, чтобы обеспечить комфортную посадку.</p>
            <p>При выборе размера ориентируйтесь на длину стельки, указанную в карточке товара.</p>
          </div>
          <div className="mt-[30px] w-full max-w-[800px] aspect-[16/9] rounded-[15px] overflow-hidden bg-[#f0f0f0]">
            <img src="/images/size_insole.png" alt="Длина стопы и стельки" className="w-full h-full object-cover" />
          </div>
        </section>
      </div>

      <SupportCTA />
    </>
  )
}
