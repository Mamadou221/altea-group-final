import ServiceCard from '../components/ServiceCard'
import Hero from '../components/Hero'

const services = [
  { title: 'Construction', description: 'Bâtissons vos projets.', image: '/images/construction.jpg' },
  { title: 'Immobilier', description: 'Trouvez votre logement idéal.', image: '/images/immobilier.jpg' },
  { title: 'Agronomie', description: 'Solutions agricoles innovantes.', image: '/images/agronomie.jpg' },
  { title: 'Import/Export', description: 'Commerce international simplifié.', image: '/images/import-export.jpg' },
]

export default function Home() {
  return (
    <div>
      <Hero
        title="Altéa Group SARL"
        subtitle="Élever vos projets vers l’excellence"
        image="/images/hero-bg.jpg"
      />
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
        {services.map((s, i) => <ServiceCard key={i} {...s} />)}
      </div>
    </div>
  )
}
