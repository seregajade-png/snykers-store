import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

function TelegramIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  )
}

export default function SupportCTA() {
  return (
    <section>
      {/* ===== MOBILE — Figma: title + image + 2 buttons ===== */}
      <div className="lg:hidden px-[10px] mt-[50px]">
        <h2 className="font-roboto text-[20px] text-[#121212] font-normal leading-[28px]">
          Остались вопросы?&nbsp;&nbsp;Задайте их в чат поддержки.
        </h2>

        <div className="mt-[50px] w-full aspect-[301/300] rounded-[15px] overflow-hidden">
          <img src="/images/support_photo1.png" alt="Поддержка" className="w-full h-full object-cover" />
        </div>

        <a
          href="https://t.me/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full h-[39px] border border-[#5b5c5d] rounded-[5px] font-roboto text-[13px] text-[#5b5c5d] mt-[20px]"
        >
          ЗАДАТЬ ВОПРОС
        </a>

        <Link
          to="/catalog"
          className="flex items-center justify-center w-full h-[39px] border border-[#5b5c5d] rounded-[5px] font-roboto text-[13px] text-[#5b5c5d] mt-[10px]"
        >
          В КАТАЛОГ
        </Link>
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden lg:block max-w-[1856px] mx-auto px-8 py-12">
        <div className="flex flex-row gap-[30px]">
          <div className="w-[912px] flex-shrink-0 h-[554px] rounded-[15px] overflow-hidden">
            <img src="/images/support_bg.png" alt="Поддержка" className="w-full h-full object-cover object-center" />
          </div>
          <div className="flex-1 flex flex-col gap-[51px]">
            <h2 className="text-[36px] text-[#2e2e2e] leading-[1.4] uppercase">
              Остались вопросы?&nbsp;&nbsp;Задайте их в чат поддержки.
            </h2>
            <div className="flex flex-row gap-[30px] flex-1">
              <div className="flex-1 flex flex-col gap-[11px]">
                <div className="relative h-[368px] rounded-[15px] overflow-hidden">
                  <img src="/images/support_photo1.png" alt="" className="w-full h-full object-cover" />
                </div>
                <a
                  href="https://t.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-[#5b5c5d] text-white text-[20px] h-[52px] px-6 rounded-[5px] hover:bg-[#4a4b4c] transition"
                >
                  <TelegramIcon size={24} />
                  <span>Задать вопрос</span>
                </a>
              </div>
              <div className="flex-1 flex flex-col gap-[11px]">
                <div className="relative h-[368px] rounded-[15px] overflow-hidden">
                  <img src="/images/support_photo2.png" alt="" className="w-full h-full object-cover" />
                </div>
                <Link
                  to="/catalog"
                  className="flex items-center justify-between border border-[#5b5c5d] text-[#5b5c5d] font-bold text-[16px] h-[52px] px-6 rounded-[5px] hover:bg-[#5b5c5d] hover:text-white transition"
                >
                  <span>В каталог</span>
                  <ArrowUpRight size={24} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
