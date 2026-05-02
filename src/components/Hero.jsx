

function Hero() {


    return (
        <div>
            <div className="w-full relative">
                <img className="w-full" src="./public/images/hero-seraph.png" alt="Hero" />
            </div>

            <div className="absolute top-100 left-70 gap-6 flex flex-col items-center text-white">
                <h2 className="text-6xl font-bold text-black">A nova essência profunda do mar</h2>
                <p className="text-xl text-gray-600">Descubra a intensidade de Acqua di Gio Parfum.</p>
                <button className="border-4 border-solid border-yellow-600 bg-stone-600/20 text-white px-4 py-2 hover:bg-stone-700/30 transition-all duration-300 cursor-pointer hover:text-yellow-300 hover:scale-105">Compre Agora</button>
            </div>
        </div>
    )
}
9
export default Hero