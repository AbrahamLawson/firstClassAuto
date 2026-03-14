import { useState } from 'react'
import { Phone, Mail, Menu, X, Calendar, Facebook, Instagram } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="bg-white text-dark-900 py-2 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="bg-primary-500 text-dark-900 text-xs font-bold px-3 py-1 rounded">
              TOUS VÉHICULES / TOUTES ASSURANCES
            </span>
            <a href="mailto:Garagefirstclassauto@gmail.com" className="hidden md:flex items-center gap-2 text-sm text-dark-900 hover:text-primary-500">
              <Mail size={14} />
              <span>Garagefirstclassauto@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+33612506593" className="flex items-center gap-2 font-semibold text-dark-900">
              <Phone size={16} />
              <span>06 12 50 65 93</span>
            </a>
            <div className="hidden md:flex items-center gap-2">
              <a href="#" className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-dark-900 hover:bg-primary-400">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-dark-900 hover:bg-primary-400">
                <Instagram size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            {/* Logo */}
            <a href="#" className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center">
                <span className="text-dark-900 font-bold text-lg">FC</span>
              </div>
              <div>
                <span className="text-xl font-bold text-dark-900">FIRST CLASS</span>
                <span className="text-xl font-bold text-primary-500 ml-1">AUTO</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6">
              <a href="#services" className="text-gray-700 hover:text-primary-500 font-medium transition uppercase text-sm">Nos services</a>
              <a href="#comment-ca-marche" className="text-gray-700 hover:text-primary-500 font-medium transition uppercase text-sm">Comment ça marche</a>
              <a href="#testimonials" className="text-gray-700 hover:text-primary-500 font-medium transition uppercase text-sm">Avis clients</a>
              <a href="#faq" className="text-gray-700 hover:text-primary-500 font-medium transition uppercase text-sm">FAQ</a>
              <a href="#localisation" className="text-gray-700 hover:text-primary-500 font-medium transition uppercase text-sm">Contact</a>
            </nav>

            {/* CTA Button */}
            <a 
              href="#appointment" 
              className="hidden md:flex items-center gap-2 bg-primary-500 hover:bg-primary-400 text-dark-900 px-6 py-3 rounded-full font-bold transition-all"
            >
              <Calendar size={18} />
              <span>Prendre RDV</span>
            </a>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-100">
              <nav className="flex flex-col space-y-4">
                <a href="#services" className="text-gray-700 hover:text-primary-500 font-medium transition" onClick={() => setIsMenuOpen(false)}>Nos services</a>
                <a href="#comment-ca-marche" className="text-gray-700 hover:text-primary-500 font-medium transition" onClick={() => setIsMenuOpen(false)}>Comment ça marche</a>
                <a href="#testimonials" className="text-gray-700 hover:text-primary-500 font-medium transition" onClick={() => setIsMenuOpen(false)}>Avis clients</a>
                <a href="#faq" className="text-gray-700 hover:text-primary-500 font-medium transition" onClick={() => setIsMenuOpen(false)}>FAQ</a>
                <a href="#localisation" className="text-gray-700 hover:text-primary-500 font-medium transition" onClick={() => setIsMenuOpen(false)}>Contact</a>
                <a href="#appointment" className="flex items-center justify-center gap-2 bg-primary-500 text-dark-900 px-5 py-3 rounded-full font-bold">
                  <Calendar size={18} />
                  <span>Prendre RDV</span>
                </a>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
