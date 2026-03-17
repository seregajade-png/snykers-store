import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { CheckCircle } from 'lucide-react'

export default function OrderSuccessPage() {
  return (
    <>
      <Helmet>
        <title>Заказ оформлен — SNYKERS</title>
      </Helmet>

      <div className="max-w-[1856px] mx-auto px-4 lg:px-8 py-20 text-center">
        <CheckCircle size={64} className="mx-auto text-[#4CAF50] mb-6" />
        <h1 className="text-[32px] lg:text-[40px] font-bold uppercase text-[#2e2e2e] mb-4">
          ЗАКАЗ ОФОРМЛЕН
        </h1>
        <p className="text-[16px] text-[#5b5c5d] mb-2 max-w-md mx-auto">
          Спасибо за заказ! Наш менеджер свяжется с вами в ближайшее время для подтверждения.
        </p>
        <p className="text-[14px] text-[#8f8f8f] mb-8">
          Номер заказа: #{Math.floor(10000 + Math.random() * 90000)}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/catalog"
            className="inline-block bg-[#2e2e2e] text-white px-8 py-4 text-[14px] uppercase tracking-wider font-bold hover:bg-[#1a1a1a] transition rounded-[5px]"
          >
            Продолжить покупки
          </Link>
          <Link
            to="/"
            className="inline-block border border-[#2e2e2e] text-[#2e2e2e] px-8 py-4 text-[14px] uppercase tracking-wider font-bold hover:bg-[#2e2e2e] hover:text-white transition rounded-[5px]"
          >
            На главную
          </Link>
        </div>
      </div>
    </>
  )
}
