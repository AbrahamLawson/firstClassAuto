export default function Recycling() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <span className="inline-block bg-primary-500 text-dark-900 font-medium px-4 py-2 rounded-full text-sm mb-6">
              Pare-brise recyclé = prime garantie
            </span>
            
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Recyclage local, impact national
            </h2>
            
            <p className="text-gray-600">
              Votre ancien vitrage est repris et recyclé dans notre filière éco-responsable. 
              Ce geste simple vous permet de toucher jusqu'à 400€. 
              Une démarche durable, bonne pour vous et pour la planète.
            </p>
          </div>

          {/* Right - Image */}
          <div className="relative h-[350px] rounded-3xl overflow-hidden shadow-xl">
            <img 
              src="/recycling.jpeg" 
              alt="Recyclage de pare-brise" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
