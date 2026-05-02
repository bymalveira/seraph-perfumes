function Collection() {
  const perfumes = [
    {
      id: 1,
      name: "Sauvage",
      brand: "Dior",
      notes: "Bergamota · Pimenta · Âmbar",
      type: "Eau de Parfum",
      volume: "100ml",
      image: "./public/images/sauvage.webp",
    },
    {
      id: 2,
      name: "Bleu de Chanel",
      brand: "Chanel",
      notes: "Cedro · Sândalo · Incenso",
      type: "Eau de Parfum",
      volume: "100ml",
      image: "./public/images/bleudechanel.jpg",
    },
    {
      id: 3,
      name: "Acqua di Giò Profumo",
      brand: "Armani",
      notes: "Mar · Patchouli · Incenso",
      type: "Parfum",
      volume: "75ml",
      image: "./public/images/acqua.jpg",
    },
    {
      id: 4,
      name: "Eros",
      brand: "Versace",
      notes: "Hortelã · Baunilha · Vetiver",
      type: "Eau de Toilette",
      volume: "100ml",
      image: "./public/images/eros.webp",
    },
    {
      id: 5,
      name: "The One",
      brand: "Dolce & Gabbana",
      notes: "Tabaco · Âmbar · Gengibre",
      type: "Eau de Parfum",
      volume: "100ml",
      image: "./public/images/theone.jpg",
    },
    {
      id: 6,
      name: "Aventus",
      brand: "Creed",
      notes: "Abacaxi · Bétula · Almíscar",
      type: "Parfum",
      volume: "100ml",
      image: "./public/images/aventos.webp",
    },
  ];

  return (
    <div id="collection">
      (
      <section className="bg-[#1b1b1b] py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-center text-white font-serif text-5xl tracking-widest mb-12 uppercase">Coleção</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {perfumes.map((perfume) => (
              <div
                key={perfume.id}
                className="border border-white/10 hover:border-yellow-600 transition-all duration-500 p-6"
              >
                <img
                  src={perfume.image}
                  alt={perfume.name}
                  className="w-full h-64 object-contain mb-6"
                />
                <p className="text-yellow-600 text-xs tracking-widest">
                  {perfume.brand}
                </p>
                <h3 className="text-white font-serif text-2xl mt-1">
                  {perfume.name}
                </h3>
                <p className="text-white/50 text-sm mt-2">{perfume.notes}</p>
                <p className="text-white/30 text-xs mt-1">
                  {perfume.type} · {perfume.volume}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Collection;
