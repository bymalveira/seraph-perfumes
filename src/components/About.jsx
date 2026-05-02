function About() {
  return (
    <section id="about" className="bg-[#161616] py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-center text-white font-serif text-5xl tracking-widest mb-12 uppercase pb-8">
          Sobre
        </h1>
        <div className="grid grid-cols-2 gap-8 items-center">
          <div className="overflow-hidden border-2 border-yellow-600">
            <img src="/images/about-img.jpg" alt="loja" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-yellow-600 tracking-widest text-sm">SOBRE NÓS</p>
            <h2 className="text-white font-serif text-4xl leading-tight">
              Uma fragrância. <br /> Uma identidade.
            </h2>
            <p className="text-white/50 text-base leading-relaxed">
              A Séraph nasceu da obsessão por momentos inesquecíveis. Cada
              fragrância é uma história silenciosa — criada para homens que
              deixam memória onde passam.
            </p>
            <div className="flex flex-col gap-2 text-white/40 text-sm">
              <span>✦ Fundada em 2020 · Paris</span>
              <span>✦ Ingredientes selecionados à mão</span>
              <span>✦ Fórmulas exclusivas e atemporais</span>
            </div>
            <button className="w-fit border border-yellow-600 text-yellow-600 px-8 py-3 tracking-widest text-sm hover:bg-yellow-600 hover:text-black transition-all duration-300">
              DESCOBRIR A MARCA
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About