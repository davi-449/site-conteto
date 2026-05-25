import { Hero } from './components/Hero'
import { Features } from './components/Features'
import { Testimonials } from './components/Testimonials'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { MessageCircle } from 'lucide-react'

function App() {
  const whatsappUrl = "https://wa.me/551148283366"

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-gray-200 selection:text-gray-900">
      <Hero />
      <Features />
      <Testimonials />
      <Contact />
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-105 transition-transform duration-300"
        aria-label="Contato via WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
      </a>
    </div>
  )
}

export default App
