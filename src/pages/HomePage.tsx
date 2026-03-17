import { Helmet } from 'react-helmet-async'
import HeroSection from '../components/HeroSection'
import BrandsSection from '../components/BrandsSection'
import ProductGrid from '../components/ProductGrid'
import TrustBadges from '../components/TrustBadges'
import SupportCTA from '../components/SupportCTA'
import { useProducts } from '../hooks/useApi'
import { mapApiProduct } from '../lib/mappers'

export default function HomePage() {
  const { data } = useProducts({ sort: 'popular', pageSize: 4 })
  const popularProducts = (data?.data || []).map(mapApiProduct)

  return (
    <>
      <Helmet>
        <title>SNYKERS — Магазин брендовых кроссовок</title>
        <meta name="description" content="Оригинальная продукция для каждого. Брендовые кроссовки по лучшим ценам." />
      </Helmet>

      <HeroSection />
      <BrandsSection />
      <TrustBadges />
      <ProductGrid products={popularProducts} title="Популярные модели" />
      <SupportCTA />
    </>
  )
}
