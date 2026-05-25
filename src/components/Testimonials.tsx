import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

export function Testimonials() {
  return (
    <section className="py-24 bg-[#F8F9FA]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-1 mb-6"
          >
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-current text-gray-900" />
            ))}
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-gray-900 mb-8"
          >
            Aprovado por quem exige excelência.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 mb-12"
          >
            Nossa nota 5.0 baseada em mais de 31 avaliações reflete nosso compromisso inabalável com o sucesso dos nossos clientes.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white p-10 md:p-12 rounded-3xl shadow-sm border border-gray-100 relative"
          >
            <Quote className="absolute top-8 left-8 w-12 h-12 text-gray-100" />
            <p className="text-xl md:text-2xl text-gray-800 italic relative z-10 font-medium leading-relaxed">
              "A Conteto mudou completamente a nossa visão sobre contabilidade. Deixou de ser apenas burocracia para se tornar uma ferramenta estratégica essencial para o nosso crescimento. Profissionalismo impecável."
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold text-lg">
                C
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">Cliente Satisfeito</p>
                <p className="text-sm text-gray-500">Empresário Local</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
