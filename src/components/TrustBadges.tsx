import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const trustItems = [
  'Оригинальная продукция',
  'Бесплатная доставка',
  'Оплата после примерки',
]

export default function TrustBadges() {
  return (
    <section>
      {/* ===== MOBILE ===== */}
      <div className="lg:hidden px-[10px] mt-[50px]">
        {/* Title — Figma: "Оплата после примерки" Roboto 30px #121212 */}
        <h2 className="font-roboto text-[30px] text-[#121212] font-normal leading-[35px]">
          Оплата после примерки
        </h2>

        {/* Trust items with line separators — Figma: Roboto 13px #5b5c5d */}
        <div className="mt-[50px]">
          {trustItems.map((item, i) => (
            <div key={i}>
              {/* Top line */}
              <div className="h-[1px] bg-[#5b5c5d]" />
              {/* Item row — Figma: text left, arrow right, py ~20px */}
              <div className="flex items-center justify-between py-[15px]">
                <span className="font-roboto text-[13px] text-[#5b5c5d] leading-[15px]">
                  {item}
                </span>
                {/* Arrow — Figma: 30px wide line */}
                <div className="w-[30px] h-[1px] bg-[#5b5c5d]" />
              </div>
            </div>
          ))}
        </div>

        {/* Image — Figma: 301x300, rounded 15 */}
        <div className="mt-[50px] w-full aspect-[301/300] rounded-[15px] overflow-hidden">
          <img
            src="/images/trust_photo.png"
            alt="Оплата после примерки"
            className="w-full h-full object-cover"
            style={{ filter: 'contrast(0.8)' }}
          />
        </div>

        {/* Button — Figma: 301x39, border #121212, Roboto 13px #121212 */}
        <Link
          to="/catalog"
          className="flex items-center justify-center w-full h-[39px] border border-[#121212] rounded-[5px] font-roboto text-[13px] text-[#121212] mt-[20px]"
        >
          В КАТАЛОГ
        </Link>

        {/* Bottom separator — Figma: line #969696 */}
        <div className="h-[1px] bg-[#969696] mt-[20px]" />
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden lg:block max-w-[1856px] mx-auto px-8 py-12">
        <div className="grid grid-cols-[599px_1fr] gap-[30px]">
          <div className="relative h-[640px] rounded-[15px] overflow-hidden">
            <img src="/images/trust_photo.png" alt="Оплата после примерки" className="w-full h-full object-cover" />
            <div className="absolute top-0 bottom-0 right-8 flex items-center">
              <span
                className="font-actay text-[58px] text-[#f6f6f6] whitespace-nowrap"
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', lineHeight: '68px' }}
              >
                Оплата после примерки
              </span>
            </div>
          </div>

          <div className="relative h-[640px] rounded-[15px] overflow-hidden">
            <img src="/images/trust_bg.png" alt="" className="w-full h-full object-cover" />
            <div className="absolute bottom-10 left-[75px] right-10 flex flex-col gap-4">
              {trustItems.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-white flex-shrink-0" />
                  <span className="font-actay text-[24px] text-white leading-[29px]">{item}</span>
                </div>
              ))}
              <Link
                to="/catalog"
                className="mt-4 inline-flex items-center justify-between bg-[#5b5c5d] text-white font-bold text-[16px] h-[52px] px-6 rounded-[5px] w-full max-w-[454px] hover:bg-[#4a4b4c] transition"
              >
                <span>В каталог</span>
                <ArrowUpRight size={24} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
