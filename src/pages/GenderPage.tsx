import { useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import HeroSection from '../components/HeroSection'
import BrandsSection from '../components/BrandsSection'
import ProductGrid from '../components/ProductGrid'
import TrustBadges from '../components/TrustBadges'
import SupportCTA from '../components/SupportCTA'
import { useProducts } from '../hooks/useApi'
import { mapApiProduct } from '../lib/mappers'

export default function GenderPage() {
  const { gender } = useParams<{ gender: string }>()
  const isMen = gender === 'men'
  const label = isMen ? 'Мужское' : 'Женское'

  const { data } = useProducts({ sort: 'popular', pageSize: 8 })
  const products = (data?.data || []).map(mapApiProduct)

  return (
    <>
      <Helmet>
        <title>{label} — SNYKERS</title>
        <meta name="description" content={`${label} — оригинальные брендовые кроссовки и одежда в интернет-магазине SNYKERS.`} />
      </Helmet>

      <HeroSection />
      <BrandsSection />
      <TrustBadges />
      <ProductGrid products={products} title={`${label} — популярные модели`} />
      <SupportCTA />
    </>
  )
}
