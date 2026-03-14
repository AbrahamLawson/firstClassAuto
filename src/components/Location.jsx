import { Phone, Mail, MapPin } from 'lucide-react'

export default function Location() {
  return (
    <section id="localisation" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map */}
          <div className="rounded-3xl overflow-hidden h-[400px] shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2623.5!2d2.2066!3d48.8922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e664d5e3c3b5e7%3A0x1!2s5%20Avenue%20Henri%20Martin%2C%2092000%20Nanterre!5e0!3m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localisation FIRST CLASS AUTO"
            ></iframe>
          </div>

          {/* Content */}
          <div>
            <span className="inline-block bg-primary-500 text-dark-900 font-medium px-4 py-2 rounded-full text-sm mb-6">
              Venez nous rencontrer
            </span>
            
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Où sommes-nous ?
            </h2>
            
            <p className="text-gray-600 mb-8">
              Notre centre First Class Auto vous accueille du lundi au samedi. 
              Nous intervenons rapidement, avec ou sans rendez-vous. Contactez-nous ou passez directement nous voir.
            </p>

            {/* Contact Info */}
            <div className="space-y-4 mb-8">
              <a href="tel:+33612506593" className="flex items-center gap-3 text-gray-700 hover:text-primary-500 transition-colors">
                <Phone className="w-5 h-5 text-primary-500" />
                <span>06 12 50 65 93</span>
              </a>

              <a href="mailto:Garagefirstclassauto@gmail.com" className="flex items-center gap-3 text-gray-700 hover:text-primary-500 transition-colors">
                <Mail className="w-5 h-5 text-primary-500" />
                <span>Garagefirstclassauto@gmail.com</span>
              </a>

              <div className="flex items-center gap-3 text-gray-700">
                <MapPin className="w-5 h-5 text-primary-500" />
                <span>5 Avenue Henri Martin, 92000 Nanterre, France</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#4285F4] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#3367D6] transition-all"
              >
                <span className="font-bold">G</span>
                <span>GOOGLE MAPS</span>
              </a>
              <a 
                href="https://waze.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 border-2 border-[#33CCFF] text-[#33CCFF] px-6 py-3 rounded-lg font-medium hover:bg-[#33CCFF]/10 transition-all"
              >
                <span>🚗</span>
                <span>WAZE</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
