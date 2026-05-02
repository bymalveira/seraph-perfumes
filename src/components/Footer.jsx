function Footer() {
  return (
    <footer id="footer" className="bg-[#0a0a0a] border-t border-white/10 py-16 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-3 items-center gap-8">

        <div className="flex flex-col gap-2">
          <img src="/images/logo-seraph.png" alt="logo" className="w-32" />
          <p className="text-white/30 text-sm mt-2">
            Fragrâncias para homens <br /> que deixam memória.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <p className="text-yellow-600 tracking-widest text-xs">NAVEGAÇÃO</p>
          <a href="#collection" className="text-white/50 hover:text-white transition-all text-sm">Coleção</a>
          <a href="#about" className="text-white/50 hover:text-white transition-all text-sm">Sobre</a>
          <a href="#testimony" className="text-white/50 hover:text-white transition-all text-sm">Depoimentos</a>
          <a href="#contact" className="text-white/50 hover:text-white transition-all text-sm">Contato</a>
        </div>

        <div id="contact" className="flex flex-col items-end gap-4">
          <p className="text-yellow-600 tracking-widest text-xs">REDES SOCIAIS</p>
          <i className="fa-brands fa-instagram text-white/50 hover:text-white transition-all cursor-pointer text-xl"></i>
          <i className="fa-brands fa-facebook text-white/50 hover:text-white transition-all cursor-pointer text-xl"></i>
          <i className="fa-brands fa-twitter text-white/50 hover:text-white transition-all cursor-pointer text-xl"></i>
        </div>

      </div>
      <div className="max-w-7xl mx-auto border-t border-white/10 mt-12 pt-6">
        <p className="text-white/20 text-xs text-center">
          © 2025 Séraph. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}

export default Footer