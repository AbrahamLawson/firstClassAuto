const steps = [
  {
    number: 1,
    title: "Prendre rendez-vous",
    emoji: "📅",
    description: "Planifiez votre rendez-vous en ligne ou par téléphone dans notre centre First Class Auto.",
    link: true
  },
  {
    number: 2,
    title: "Changement du vitrage",
    emoji: "🚗",
    description: "Nos techniciens réalisent le remplacement du pare-brise avec un vitrage certifié, installé rapidement et dans le respect des normes."
  },
  {
    number: 3,
    title: "Réception de votre argent",
    emoji: "🤑",
    description: "Après l'intervention, recevez jusqu'à 400€ pour la reprise de votre ancien vitrage, sans avance de frais ni démarches complexes."
  }
]

export default function HowItWorks() {
  return (
    <section id="comment-ca-marche" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary-500 text-dark-900 font-medium px-4 py-2 rounded-full text-sm mb-6">
            Processus simple et rapide
          </span>
          
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comment ça marche ?
          </h2>
          
          <p className="text-gray-600 max-w-2xl mx-auto">
            Avec First Class Auto, remplacer votre pare-brise devient simple, rapide et rémunéré. 
            Bénéficiez jusqu'à 400€ avec un service écologique et sécurisé.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              {/* Step Badge */}
              <div className="relative inline-block mb-6">
                {/* Green base */}
                <div className="w-32 h-24 bg-primary-500 rounded-[50%] flex items-end justify-center relative">
                  {/* Inner gradient effect */}
                  <div className="absolute inset-x-4 bottom-2 h-16 bg-primary-400 rounded-[50%] opacity-50" />
                  {/* Number circle */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-20 bg-primary-600 rounded-full flex flex-col items-center justify-center border-4 border-primary-500">
                    <span className="text-white text-xs font-medium">ÉTAPE</span>
                    <span className="text-white text-2xl font-bold">{step.number}</span>
                  </div>
                </div>
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {step.title} {step.emoji}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 text-sm mb-4">
                {step.description}
              </p>
              
              {/* Link */}
              {step.link && (
                <a href="#appointment" className="text-primary-500 font-medium hover:underline">
                  Prendre rendez-vous
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
