import { motion } from 'framer-motion'
import { Calculator, Briefcase, TrendingUp, FileText } from 'lucide-react'

const features = [
  {
    icon: <Calculator className="w-6 h-6" />,
    title: "Gestão Contábil",
    description: "Precisão absoluta nos números da sua empresa, garantindo conformidade e tranquilidade para você focar no crescimento."
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Planejamento Tributário",
    description: "Estratégias inteligentes para reduzir sua carga tributária de forma legal e maximizar seus lucros."
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "BPO Financeiro",
    description: "Terceirização da gestão financeira com relatórios claros e insights para tomadas de decisão ágeis."
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Departamento Pessoal",
    description: "Gestão completa da folha de pagamento, encargos e rotinas trabalhistas com total segurança jurídica."
  }
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export function Features() {
  return (
    <section className="py-24 bg-white" id="servicos">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Serviços Especializados</h2>
          <p className="text-lg text-gray-600">
            Nossa expertise se transforma em resultados concretos para o seu negócio através de soluções personalizadas e de alto impacto.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="p-8 rounded-2xl bg-gray-50 hover:bg-white border border-transparent hover:border-gray-200 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-xl bg-gray-900 text-white flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
