import { Star } from 'lucide-react'

const testimonials = [
  {
    initials: "JD",
    name: "Jean D.",
    text: "Service impeccable et rapide. J'ai récupéré 400€ pour mon ancien pare-brise, je recommande !",
    rating: 5
  },
  {
    initials: "SL",
    name: "Sarah L.",
    text: "L'équipe a remplacé mon pare-brise en moins d'une heure. Tout était clair, efficace et sans mauvaise surprise.",
    rating: 5
  },
  {
    initials: "KB",
    name: "Karim B.",
    text: "Très bon accueil, service rapide et écologique. Le remboursement est un vrai plus que je n'ai vu nulle part ailleurs.",
    rating: 5
  },
  {
    initials: "CM",
    name: "Claire M.",
    text: "J'ai été rappelée quelques minutes après ma demande. Le jour du rendez-vous, tout s'est passé parfaitement.",
    rating: 5
  },
  {
    initials: "NR",
    name: "Nicolas R.",
    text: "Centre très professionnel, pare-brise remplacé avec soin. Je suis reparti avec un vitrage neuf et 350€ en poche.",
    rating: 5
  },
  {
    initials: "FH",
    name: "Fatima H.",
    text: "Techniciens compétents, intervention rapide. Je recommande vivement First Class Auto !",
    rating: 5
  }
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-primary-500 text-dark-900 font-medium px-4 py-2 rounded-full text-sm mb-6">
            Avis clients certifiés
          </span>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Nos témoignages
          </h2>
          
          <p className="text-gray-400 max-w-2xl mx-auto">
            Des milliers de clients nous font déjà confiance pour leur remplacement pare-brise. 
            Découvrez leurs retours après intervention dans nos centres First Class Auto.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-dark-800 rounded-2xl p-6 border border-gray-800"
            >
              {/* Avatar */}
              <div className="w-14 h-14 bg-primary-500 rounded-full flex items-center justify-center mb-4">
                <span className="text-dark-900 font-bold text-lg">{testimonial.initials}</span>
              </div>
              
              {/* Name */}
              <p className="text-white font-semibold mb-2">{testimonial.name}</p>
              
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              {/* Text */}
              <p className="text-gray-400 text-sm">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
