import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    question: "Qui peut bénéficier de la prime jusqu'à 400€ ?",
    answer: "Toute personne remplaçant son pare-brise dans notre centre peut en bénéficier. Le montant dépend du modèle du vitrage."
  },
  {
    question: "Quand puis-je prendre rendez-vous ?",
    answer: "Vous pouvez prendre rendez-vous immédiatement en ligne ou par téléphone. Nos équipes vous recontactent sous 1h."
  },
  {
    question: "Quelles assurances acceptez-vous ?",
    answer: "Nous travaillons avec toutes les compagnies d'assurance. Il n'y a aucune avance de frais à prévoir."
  },
  {
    question: "Où se passe l'intervention ?",
    answer: "L'intervention se déroule dans notre centre First Class Auto. Nous pouvons également intervenir à domicile sur demande."
  },
  {
    question: "Comment se passe la réparation ou le remplacement ?",
    answer: "Nous diagnostiquons l'état du vitrage puis procédons au remplacement avec un vitrage certifié, dans le respect des normes constructeur."
  },
  {
    question: "Pourquoi recycler mon pare-brise ?",
    answer: "Recycler votre pare-brise est un geste écologique qui vous permet de recevoir une prime jusqu'à 400€."
  },
  {
    question: "Combien coûte l'intervention ?",
    answer: "L'intervention est sans frais pour vous si vous êtes assuré bris de glace. Nous facturons directement votre assurance."
  }
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-primary-500 text-dark-900 font-medium px-4 py-2 rounded-full text-sm mb-6">
            Des réponses précises
          </span>
          
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Questions fréquentes
          </h2>
          
          <p className="text-gray-600 max-w-2xl mx-auto">
            Vous avez des questions avant de prendre rendez-vous ? Voici les réponses aux 
            demandes les plus courantes concernant notre entreprise First Class Auto.
          </p>
        </div>

        {/* Questions */}
        <div className="divide-y divide-gray-200">
          {faqs.map((faq, index) => (
            <div key={index}>
              <button
                className="w-full py-5 text-left flex items-center justify-between gap-4"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-4 h-4 text-gray-600" />
                  ) : (
                    <Plus className="w-4 h-4 text-gray-600" />
                  )}
                </div>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 pb-5' : 'max-h-0'
                }`}
              >
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
