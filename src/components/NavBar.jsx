function NavBar() {
    
  return (
    
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 text-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-center gap-8">
        <div className="flex items-center gap-2">
          <img
            src="./public/images/logo-seraph.png"
            alt="Séraph - Perfumes"
            className="h-8 w-auto"
          />
          <span className="text-xl font-bold cursor-pointer">Séraph - Perfumes</span>
        </div>

        <a href="#collection" className="hover:text-gray-500 transition-all duration-300 cursor-pointer">Coleção</a>
        <a href="#about" className="hover:text-gray-500 transition-all duration-300 cursor-pointer">Sobre</a>
        <a href="#contact" className="hover:text-gray-500 transition-all duration-300 cursor-pointer">Contato</a>
        <button className="cursor-pointer bg-stone-600 text-white rounded-full px-4 py-2 hover:bg-stone-700 transition-all duration-300 hover:scale-105">Comprar</button>
      </div>
    </nav>
  );
}

export default NavBar