import { useState } from 'react'
import { Phone, Star } from 'lucide-react'

const glassTypes = [
  { id: 'parebrise', label: 'Pare-brise', image: '/car-parebrise.png' },
  { id: 'toit', label: 'Toit', image: '/car-toit.png' },
  { id: 'laterale', label: 'Vitre latérale', image: '/car-laterale.png' },
  { id: 'lunette', label: 'Lunette arrière', image: '/car-lunette.png' },
]

const FissureIcon = () => (
  <svg viewBox="0 0 80 80" className="w-full h-16">
    <path 
      d="M 15 65 L 28 45 L 22 38 L 40 22 L 35 15 L 55 5" 
      stroke="#2d2d2d" 
      strokeWidth="3" 
      fill="none" 
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M 28 45 L 45 50" stroke="#2d2d2d" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M 40 22 L 55 28" stroke="#2d2d2d" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M 22 38 L 10 32" stroke="#2d2d2d" strokeWidth="2" fill="none" strokeLinecap="round"/>
  </svg>
)

const ImpactIcon = () => (
  <svg viewBox="0 0 80 80" className="w-full h-16">
    <circle cx="40" cy="40" r="8" fill="none" stroke="#2d2d2d" strokeWidth="2"/>
    <circle cx="40" cy="40" r="3" fill="#2d2d2d"/>
    <path d="M 40 32 L 40 12" stroke="#2d2d2d" strokeWidth="2" strokeLinecap="round"/>
    <path d="M 40 48 L 40 68" stroke="#2d2d2d" strokeWidth="2" strokeLinecap="round"/>
    <path d="M 32 40 L 12 40" stroke="#2d2d2d" strokeWidth="2" strokeLinecap="round"/>
    <path d="M 48 40 L 68 40" stroke="#2d2d2d" strokeWidth="2" strokeLinecap="round"/>
    <path d="M 34 34 L 20 20" stroke="#2d2d2d" strokeWidth="2" strokeLinecap="round"/>
    <path d="M 46 46 L 60 60" stroke="#2d2d2d" strokeWidth="2" strokeLinecap="round"/>
    <path d="M 46 34 L 60 20" stroke="#2d2d2d" strokeWidth="2" strokeLinecap="round"/>
    <path d="M 34 46 L 20 60" stroke="#2d2d2d" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

const damageTypes = [
  { id: 'fissure', label: 'Fissure', Icon: FissureIcon },
  { id: 'impact', label: 'Impact', Icon: ImpactIcon },
]

export default function Hero() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    glass: '',
    damage: '',
    vehicle: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    postalCode: '',
    consent: false
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSelect = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const nextStep = () => {
    if (step === 1 && formData.glass && formData.damage) {
      setStep(2)
    }
  }

  return (
    <>
    {/* Hero Section */}
    <section id="appointment" className="relative min-h-[85vh] pt-32">
      {/* Background image with blur and cyan overlay */}
      <div className="absolute inset-0">
        <img 
          src="/hero-bg.jpg" 
          alt="" 
          className="w-full h-full object-cover"
        />
        {/* Cyan gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/70 via-primary-500/60 to-primary-500/50" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Text */}
          <div className="text-white">
            {/* Brand */}
            <div className="mb-6">
              <span className="text-dark-900 text-4xl md:text-5xl font-black">FIRST CLASS</span>
              <br />
              <span className="text-dark-900 text-4xl md:text-5xl font-black">AUTO</span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-dark-900 leading-tight mb-4">
              Remplacez votre<br />pare-brise
            </h1>

            {/* Subtitle */}
            <p className="text-dark-900/80 text-xl mb-8">
              Sans stress et avec professionnalisme
            </p>

            {/* CTA Button */}
            <a 
              href="#form"
              className="inline-block bg-dark-900 text-white font-semibold py-4 px-8 rounded-full hover:bg-dark-800 transition-all"
            >
              Prendre rendez-vous
            </a>
          </div>

          {/* Right Column - Promo Card */}
          <div className="flex justify-center lg:justify-end">
            <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-sm border-4 border-primary-500">
              <div className="text-center">
                <span className="text-6xl md:text-7xl font-black text-primary-500">400€</span>
                <p className="text-2xl md:text-3xl font-bold text-dark-900 mt-2">OFFERTS</p>
                <p className="text-xl md:text-2xl font-bold text-dark-900">EN CHÈQUE</p>
                <p className="text-xl md:text-2xl font-bold text-dark-900 mb-4">BANCAIRE</p>
                
                <div className="bg-primary-500 text-dark-900 py-3 px-6 rounded-xl inline-block">
                  <span className="text-lg font-bold">+ FRANCHISE OFFERTE</span>
                </div>
                
                {/* Mascot/Icon */}
                <div className="mt-6">
                  <div className="w-20 h-20 bg-primary-500 rounded-full mx-auto flex items-center justify-center">
                    <span className="text-4xl">🚗</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Form Section */}
    <section id="form" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Prenez rendez-vous en toute simplicité
            </h3>
            <p className="text-gray-500 mb-6">
              Prenez rendez-vous en quelques clics : notre équipe vous recontacte rapidement pour confirmer l'intervention.
            </p>

            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-4xl">✅</span>
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Demande envoyée !</h4>
                <p className="text-gray-500">Nous vous rappelons dans l'heure.</p>
              </div>
            ) : (
              <>

                {step === 1 && (
                  <div className="space-y-6">
                    {/* Glass Type Selection */}
                    <div>
                      <label className="block text-gray-900 font-medium mb-3">
                        Quel type de vitrage est endommagé ? <span className="text-red-500">*</span>
                      </label>
                      
                      <div className="grid grid-cols-4 gap-3">
                        {glassTypes.map((type) => (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => handleSelect('glass', type.id)}
                            className={`p-3 rounded-2xl transition-all ${
                              formData.glass === type.id
                                ? 'bg-gray-200 ring-2 ring-primary-500'
                                : 'bg-gray-100 hover:bg-gray-200'
                            }`}
                          >
                            <img src={type.image} alt={type.label} className="w-full h-20 object-contain" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Damage Type Selection */}
                    <div>
                      <label className="block text-gray-900 font-medium mb-3">
                        Que voyez-vous sur le vitrage concerné ? <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {damageTypes.map((type) => (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => handleSelect('damage', type.id)}
                            className={`p-4 rounded-2xl transition-all ${
                              formData.damage === type.id
                                ? 'bg-gray-200 ring-2 ring-primary-500'
                                : 'bg-gray-100 hover:bg-gray-200'
                            }`}
                          >
                            <type.Icon />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Vehicle Input */}
                    <div>
                      <label className="block text-gray-900 font-medium mb-2">
                        Quel est l'immatriculation ou le modèle du véhicule ? <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="vehicle"
                        value={formData.vehicle}
                        onChange={handleChange}
                        className="w-full bg-gray-100 border-0 rounded-xl px-4 py-3 text-gray-900 focus:ring-2 focus:ring-primary-500 focus:outline-none"
                        placeholder=""
                      />
                    </div>

                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={nextStep}
                        disabled={!formData.glass || !formData.damage}
                        className="bg-primary-500 text-white font-bold py-4 px-16 rounded-full hover:bg-primary-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide"
                      >
                        Suivant
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Prénom et Nom */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-900 font-medium mb-2">
                          Prénom <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          required
                          value={formData.firstName}
                          onChange={handleChange}
                          className="w-full bg-gray-100 border-0 rounded-xl px-4 py-3 text-gray-900 focus:ring-2 focus:ring-primary-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-900 font-medium mb-2">
                          Nom de famille <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          required
                          value={formData.lastName}
                          onChange={handleChange}
                          className="w-full bg-gray-100 border-0 rounded-xl px-4 py-3 text-gray-900 focus:ring-2 focus:ring-primary-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Email et Téléphone */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-900 font-medium mb-2">
                          E-mail <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-gray-100 border-0 rounded-xl px-4 py-3 text-gray-900 focus:ring-2 focus:ring-primary-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-900 font-medium mb-2">
                          Téléphone <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-gray-100 border-0 rounded-xl px-4 py-3 text-gray-900 focus:ring-2 focus:ring-primary-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Code postal */}
                    <div>
                      <label className="block text-gray-900 font-medium mb-2">
                        Code postal <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="postalCode"
                        required
                        value={formData.postalCode}
                        onChange={handleChange}
                        className="w-full bg-gray-100 border-0 rounded-xl px-4 py-3 text-gray-900 focus:ring-2 focus:ring-primary-500 focus:outline-none"
                      />
                    </div>

                    {/* Traitement des données */}
                    <div>
                      <p className="text-gray-900 font-medium mb-2">Traitement des données</p>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          name="consent"
                          checked={formData.consent}
                          onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                          className="mt-1 w-5 h-5 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                        />
                        <span className="text-gray-600 text-sm">
                          J'accepte que les informations saisies soient utilisées à des fins commerciales.
                        </span>
                      </label>
                    </div>

                    {/* Boutons */}
                    <div className="flex gap-4 pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex-1 bg-primary-500 text-white font-bold py-4 rounded-full hover:bg-primary-600 transition-all uppercase"
                      >
                        Précédent
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-primary-500 text-white font-bold py-4 rounded-full hover:bg-primary-600 transition-all uppercase"
                      >
                        Me faire rappeler
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
        </div>
      </div>
    </section>
    </>
  )
}
