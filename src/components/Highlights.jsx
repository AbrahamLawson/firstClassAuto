const highlights = [
  {
    image: '/highlight-1.jpg',
    title: 'Franchise nationale',
    description: 'Un réseau de plus de 60 centres en France. La même qualité de service, partout.'
  },
  {
    image: '/highlight-2.jpg',
    title: 'Intervention en 1h',
    description: 'Remplacement pare-brise express avec ou sans rendez-vous. Zéro attente, zéro tracas.'
  },
  {
    image: '/highlight-3.jpg',
    title: 'Zéro déchet automobile',
    description: 'Chaque vitrage remplacé est recyclé. Une vraie alternative aux pratiques polluantes.'
  }
]

export default function Highlights() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-primary-500 text-dark-900 font-medium px-4 py-2 rounded-full text-sm mb-6">
            Pourquoi choisir First Class Auto ?
          </span>
          
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos atouts clés
          </h2>
          
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nous combinons qualité, rapidité et écoresponsabilité dans chaque intervention. 
            Découvrez ce qui nous différencie des autres prestataires.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div key={index} className="group">
              <div className="h-[250px] rounded-3xl overflow-hidden mb-6">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
