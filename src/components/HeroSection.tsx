import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section>
      {/* ===== MOBILE ===== */}
      <div className="lg:hidden px-[10px]">
        {/* Hero text block — Figma: y=70, 300x178 */}
        <div className="mt-[20px]">
          {/* Title — Figma: AGMelanie 30px #121212, lineHeight 35.43px */}
          <h1
            className="text-[30px] text-[#121212] uppercase"
            style={{ fontFamily: 'AGMelanie, serif', fontWeight: 400, lineHeight: '35.43px' }}
          >
            ОРИГИНАЛЬНАЯ ПРОДУКЦИЯ ДЛЯ КАЖДОГО
          </h1>
          {/* Subtitle — Figma: Arimo 10px #000000, lineHeight 23.67px */}
          <p className="font-arimo text-[10px] text-black mt-0" style={{ lineHeight: '23.67px' }}>
            По самым выгодным ценам в России
          </p>
          {/* Button — Figma: 300x39, border #121212, rounded 5, Roboto 13px #121212 */}
          <Link
            to="/catalog"
            className="flex items-center justify-center w-full h-[39px] border border-[#121212] rounded-[5px] font-roboto text-[13px] text-[#121212] mt-[10px]"
          >
            ПЕРЕЙТИ В КАТАЛОГ
          </Link>
        </div>

        {/* Hero image — Figma: 300x286, y=263 */}
        <div className="mt-[15px] w-full h-[286px] overflow-hidden">
          <img
            src="/images/hero_banner.png"
            alt="Оригинальная продукция"
            className="w-full h-full object-cover"
          />
        </div>

        {/* ЖЕНСКОЕ card — Figma: 300x380, rounded 15, gradient overlay */}
        <Link to="/catalog?gender=female" className="block relative w-full h-[380px] rounded-[15px] overflow-hidden mt-[49px]">
          <img src="/images/catalog_female.png" alt="Женское" className="w-full h-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
          <span className="absolute bottom-[62px] left-1/2 -translate-x-1/2 font-arimo text-[22px] text-white uppercase">
            ЖЕНСКОЕ
          </span>
        </Link>

        {/* МУЖСКОЕ card — Figma: 300x380, rounded 15 */}
        <Link to="/catalog?gender=male" className="block relative w-full h-[380px] rounded-[15px] overflow-hidden mt-[21px]">
          <img src="/images/catalog_male.png" alt="Мужское" className="w-full h-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
          <span className="absolute bottom-[62px] left-1/2 -translate-x-1/2 font-arimo text-[22px] text-white uppercase">
            МУЖСКОЕ
          </span>
        </Link>
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden lg:block">
        {/* Hero Banner */}
        <div className="relative w-full h-[594px] overflow-hidden">
          <img
            src="/images/hero_banner.png"
            alt="Оригинальная продукция"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-12 left-8 right-auto max-w-[756px] flex flex-col gap-5">
            <h1 className="font-lora text-[52px] leading-[72.8px] uppercase text-white">
              ОРИГИНАЛЬНАЯ<br />
              ПРОДУКЦИЯ ДЛЯ<br />
              КАЖДОГО
            </h1>
            <p className="text-[18px] text-white" style={{ lineHeight: '23.67px' }}>
              По самым выгодным ценам в России
            </p>
            <Link
              to="/catalog"
              className="bg-white rounded-[5px] h-[68px] max-w-[744px] flex items-center justify-center text-[20px] text-[#2e2e2e] hover:bg-gray-100 transition border border-[#2e2e2e]"
            >
              ПЕРЕЙТИ В КАТАЛОГ
            </Link>
          </div>
        </div>

        {/* МУЖСКОЕ / ЖЕНСКОЕ — desktop: side by side */}
        <div className="max-w-[1856px] mx-auto px-8 mt-5">
          <div className="grid grid-cols-2 gap-4">
            <Link to="/catalog?gender=male" className="relative h-[810px] rounded-[15px] overflow-hidden group">
              <img src="/images/catalog_male.png" alt="Мужское" className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[40px] font-bold text-white drop-shadow-lg">МУЖСКОЕ</span>
              </div>
            </Link>
            <Link to="/catalog?gender=female" className="relative h-[810px] rounded-[15px] overflow-hidden group">
              <img src="/images/catalog_female.png" alt="Женское" className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[40px] font-bold text-white drop-shadow-lg">ЖЕНСКОЕ</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
