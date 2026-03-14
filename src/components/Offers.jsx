import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Offers() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const offers = [
    {
      id: 1,
      title: "1 PARE-BRISE REMPLACÉ =",
      subtitle: "TON AIRFRYER",
      highlight: "OFFERT !",
      image: "🍳",
      bg: "bg-gradient-to-br from-primary-400 to-primary-600"
    },
    {
      id: 2,
      title: "PARE-BRISE REMPLACÉ =",
      subtitle: "JUSQU'À 4 PNEUS",
      highlight: "OFFERTS !",
      image: "🛞",
      bg: "bg-gradient-to-br from-primary-500 to-primary-700"
    },
    {
      id: 3,
      title: "200€",
      subtitle: "OFFERTS",
      highlight: "EN REMPLAÇANT VOS 2 OPTIQUES DE PHARES",
      image: "🚗",
      bg: "bg-gradient-to-br from-primary-600 to-dark-900"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % offers.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [offers.length])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + offers.length) % offers.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % offers.length)
  }

  return (
    <section className="py-16 bg-primary-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">RIEN À DÉBOURSER !</p>
          <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
            Notre offre, remplacement de pare-brise
          </h2>
          <p className="text-lg text-gray-600">
            Faites votre choix, un chèque de <span className="font-bold">400€ + franchise offerte</span> ou le cadeau de votre choix.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative mb-8">
          {/* Navigation Buttons */}
          <button 
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition -ml-4"
          >
            <ChevronLeft size={24} className="text-dark-900" />
          </button>
          <button 
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition -mr-4"
          >
            <ChevronRight size={24} className="text-dark-900" />
          </button>

          {/* Slides Container */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {offers.map((offer) => (
                <div 
                  key={offer.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className={`${offer.bg} rounded-3xl p-8 md:p-12 text-white relative overflow-hidden min-h-[350px] flex items-center shadow-xl mx-auto max-w-4xl`}>
                    {/* Background Icon */}
                    <div className="absolute top-8 right-8 text-8xl opacity-30">
                      {offer.image}
                    </div>
                    
                    {/* Content */}
                    <div className="relative z-10 flex-1">
                      <p className="text-lg font-medium opacity-90 mb-2">{offer.title}</p>
                      <p className="text-4xl md:text-5xl font-black mb-4">{offer.subtitle}</p>
                      <p className="text-2xl md:text-3xl font-black text-dark-900 bg-white inline-block px-4 py-2 rounded-xl">
                        {offer.highlight}
                      </p>
                    </div>

                    {/* Logo */}
                    <div className="absolute bottom-6 right-6">
                      <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center">
                        <span className="text-primary-500 font-bold text-lg">FC</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {offers.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? 'bg-primary-500 w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-lg text-dark-900">
            Un impact ? Une fissure ? {' '}
            <a href="#form" className="font-bold underline hover:text-primary-600">
              Prenez rendez-vous !
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
