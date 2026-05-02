const testimonials = [
  {
    id: 1,
    name: "Gabriel Monteiro",
    city: "São Paulo",
    rating: 5,
    perfume: "Sauvage · Dior",
    text: "Uso o Sauvage há anos, mas nunca tinha encontrado um lugar com essa curadoria. A Séraph entende o que um homem de verdade quer."
  },
  {
    id: 2,
    name: "Rafael Andrade",
    city: "Rio de Janeiro",
    rating: 5,
    perfume: "Aventus · Creed",
    text: "Comprei o Aventus e recebi elogios no mesmo dia. A embalagem, o atendimento, tudo no nível da marca."
  },
  {
    id: 3,
    name: "Lucas Ferreira",
    city: "Belo Horizonte",
    rating: 5,
    perfume: "Bleu de Chanel · Chanel",
    text: "Finalmente uma loja que trata perfume como arte. O Bleu de Chanel que recebi veio perfeito e antes do prazo."
  },
]

function Testimony() {
  return (
    <section id="testimony" className="bg-[#0f0f0f] py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-white font-serif text-5xl tracking-widest mb-16 uppercase">
          O que dizem sobre nós
        </h2>
        <div className="grid grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="flex flex-col gap-4 border border-white/10 p-8 hover:border-yellow-600 hover:scale-105 transition-all duration-300">
              <div className="text-yellow-600 text-xl">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="text-white/60 text-base leading-relaxed italic">
                "{t.text}"
              </p>
              <div className="mt-auto">
                <p className="text-white font-semibold">{t.name}</p>
                <p className="text-white/30 text-sm">{t.city}</p>
                <p className="text-yellow-600/60 text-xs mt-1">Comprou: {t.perfume}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimony