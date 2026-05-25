import { motion } from 'framer-motion'
import { MapPin, Phone, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Contact() {
  const whatsappUrl = "https://wa.me/551148283366"

  return (
    <section className="py-24 bg-white" id="contato">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Pronto para elevar a gestão da sua empresa?</h2>
            <p className="text-lg text-gray-600 mb-10">
              Entre em contato com nossa equipe de especialistas e descubra como podemos estruturar o sucesso financeiro do seu negócio.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-gray-900" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg">Nosso Escritório</h4>
                  <p className="text-gray-600 mt-1">Av. Ernesto Menato, 260 - Centro Alto<br/>Ribeirão Pires - SP, 09420-000</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-gray-900" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg">Telefone & WhatsApp</h4>
                  <p className="text-gray-600 mt-1">(11) 4828-3366</p>
                </div>
              </div>
            </div>

            <Button 
              size="lg" 
              className="mt-12 h-14 px-8 text-base rounded-xl w-full sm:w-auto"
              onClick={() => window.open(whatsappUrl, '_blank')}
            >
              <MessageSquare className="mr-2 w-5 h-5" />
              Falar pelo WhatsApp
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden h-[400px] lg:h-[500px] shadow-lg border border-gray-100"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.880468962615!2d-46.41564!3d-23.713839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce16f6b533db55%3A0x6b847afb2dbbe140!2sAv.%20Ernesto%20Menato%2C%20260%20-%20Centro%20Alto%2C%20Ribeir%C3%A3o%20Pires%20-%20SP%2C%2009420-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa Conteto"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
