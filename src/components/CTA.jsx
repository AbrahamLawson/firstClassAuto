export default function CTA() {
  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-dark-800 rounded-[2.5rem] px-8 py-16 text-center">
          <span className="inline-block bg-primary-500 text-dark-900 font-medium px-4 py-2 rounded-full text-sm mb-6">
            Besoin d'un remplacement rapide ?
          </span>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Prendre rendez-vous
          </h2>
          
          <p className="text-gray-400 max-w-3xl mx-auto mb-8">
            Un impact ou une fissure ? Ne prenez aucun risque. First Class Auto remplace votre pare-brise 
            en 1h, sans avance de frais. Bénéficiez de notre service zéro papier et repartez avec une prime 
            jusqu'à 400€. Nos vitrages sont certifiés et posés dans le respect des normes constructeur.
          </p>
          
          <a 
            href="#appointment" 
            className="inline-block bg-primary-500 text-dark-900 font-bold px-8 py-4 rounded-full hover:bg-primary-400 transition-all uppercase"
          >
            Prendre rendez-vous
          </a>
        </div>
      </div>
    </section>
  )
}
