export function Footer() {
  return (
    <footer className="bg-gray-900 py-12 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 border-b border-gray-800 pb-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Conteto</h3>
            <p className="text-gray-400 max-w-xs">
              Assessoria contábil inteligente e premium, focada em resultados e segurança jurídica para o seu negócio.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Links Úteis</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Início</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Serviços</a></li>
              <li><a href="#contato" className="hover:text-white transition-colors">Contato</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Atendimento</h4>
            <p className="text-gray-400 mb-2">(11) 4828-3366</p>
            <p className="text-gray-400">Av. Ernesto Menato, 260<br/>Ribeirão Pires - SP</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Conteto Assessoria Contábil. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">Desenvolvido com excelência.</p>
        </div>
      </div>
    </footer>
  )
}
