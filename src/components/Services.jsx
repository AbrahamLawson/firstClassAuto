import { Check } from 'lucide-react'

const features = [
  "Pas d'avance de frais",
  "Toutes assurances acceptées",
  "0 démarche administrative",
  "Pas de sur-facturation",
  "Vitrages certifiés, pièces d'origine"
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-xl">
            <img 
              src="/car-service.jpeg" 
              alt="Voiture avec pare-brise" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right - Content */}
          <div>
            <span className="inline-block bg-primary-500 text-dark-900 font-medium px-4 py-2 rounded-full text-sm mb-6">
              Zéro contrainte, zéro avance
            </span>
            
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Un service simple, rapide et sans surprise
            </h2>
            
            <p className="text-gray-600 mb-8">
              Faire remplacer votre pare-brise ne devrait jamais être une galère. 
              Chez First Class Auto, tout est pris en charge. Vous repartez avec 
              un pare-brise neuf et jusqu'à 400€ pour l'ancien.
            </p>

            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-dark-900" />
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
