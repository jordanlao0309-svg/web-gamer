import React from 'react';

const games = [
  {
    id: 1,
    title: "Neon Vanguard",
    category: "FPS / CYBERPUNK",
    rating: "4.2",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    title: "Ghost Runner X",
    category: "ACCIÓN / CYBERPUNK",
    rating: "9.8",
    image: "https://images.unsplash.com/photo-1519455953755-af066f52f1d7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    title: "Vortex Racer",
    category: "DEPORTES / VELOCIDAD",
    rating: "9.2",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    title: "Etheria Saga",
    category: "RPG / FANTASÍA",
    rating: "9.5",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    title: "Mind Hacker",
    category: "PUZZLE / TÁCTICO",
    rating: "8.9",
    image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    title: "Nova Prime",
    category: "AVENTURA / ESPACIO",
    rating: "9.4",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
  }
];

export default function Catalog() {
  return (
    <section id="catalog" className="bg-[#0e0e0e] scroll-mt-28">
      <section className="px-8 py-16 text-center bg-gradient-to-b from-[#131313] to-[#0e0e0e] border-b border-white/5">
        <h1 className="text-4xl md:text-7xl font-black text-white mb-4 tracking-tighter uppercase italic">
          Explora el <span className="text-[#00E5FF] drop-shadow-[0_0_15px_rgba(0,229,255,0.4)]">Arsenal</span>
        </h1>
        <p className="text-gray-400 font-medium mb-10 max-w-2xl mx-auto">
          Encuentra tu próximo desafío en nuestra base de datos de élite. Filtra por género, plataforma o puntuación.
        </p>

        <div className="max-w-3xl mx-auto relative group">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-gray-500 group-focus-within:text-[#00E5FF] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Buscar por título, desarrollador o etiqueta..."
            className="w-full bg-[#1c1b1b] border border-white/10 rounded-xl py-5 pl-14 pr-40 text-white placeholder-gray-600 focus:outline-none focus:border-[#00E5FF]/50 focus:ring-1 focus:ring-[#00E5FF]/20 transition-all shadow-2xl"
          />
          <button className="absolute right-3 top-3 bottom-3 bg-[#00E5FF] text-[#131313] px-8 rounded-lg font-black uppercase text-xs tracking-[0.2em] hover:bg-white transition-all active:scale-95 shadow-[0_0_15px_rgba(0,229,255,0.3)]">
            Buscar
          </button>
        </div>
      </section>

      <div className="flex flex-col lg:flex-row gap-10 px-8 py-12 min-h-screen">
        <aside className="w-full lg:w-72 space-y-10">
          <div>
            <h3 className="text-white font-black uppercase tracking-widest text-xs mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#00E5FF]"></span> Género
            </h3>
            <div className="flex flex-wrap gap-2">
              <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-md text-[10px] font-bold text-gray-400 hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all">
                FPS
              </button>
              <button className="px-4 py-2 bg-[#00E5FF] border border-[#00E5FF] rounded-md text-[10px] font-black text-[#131313] shadow-[0_0_10px_rgba(0,229,255,0.3)]">
                RPG
              </button>
              <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-md text-[10px] font-bold text-gray-400 hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all">
                ACCION
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-white font-black uppercase tracking-widest text-xs mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#2ECC71]"></span> Plataforma
            </h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3 text-gray-400 hover:text-white cursor-pointer group transition-colors">
                <input type="checkbox" className="w-5 h-5 rounded border-white/10 bg-[#1c1b1b] checked:bg-[#00E5FF] checked:border-[#00E5FF] transition-all cursor-pointer" checked />
                <span className="text-sm font-bold tracking-tight">PC Master Race</span>
              </label>
              <label className="flex items-center gap-3 text-gray-400 hover:text-white cursor-pointer group transition-colors">
                <input type="checkbox" className="w-5 h-5 rounded border-white/10 bg-[#1c1b1b] checked:bg-[#00E5FF] checked:border-[#00E5FF] transition-all cursor-pointer" />
                <span className="text-sm font-bold tracking-tight">Xbox Series X|S</span>
              </label>
            </div>
          </div>
        </aside>

        <main className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {games.map(game => (
              <div key={game.id} className="group relative bg-[#1c1b1b] rounded-2xl overflow-hidden border border-white/5 hover:border-[#00E5FF]/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,229,255,0.1)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={game.image}
                    alt={game.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c1b1b] via-transparent to-transparent"></div>
                  <button className="absolute top-4 right-4 p-2.5 bg-[#131313]/60 backdrop-blur-md rounded-full text-white/50 hover:text-red-500 hover:bg-white/10 transition-all">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-black text-white group-hover:text-[#00E5FF] transition-colors tracking-tight italic uppercase">
                        {game.title}
                      </h4>
                      <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
                        {game.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 bg-[#131313] px-2 py-1 rounded border border-[#00E5FF]/20">
                      <span className="text-[#00E5FF] text-[10px] font-black italic">
                        {game.rating}
                      </span>
                    </div>
                  </div>

                  <button className="w-full py-4 bg-white/5 border border-white/10 text-white font-black uppercase text-[10px] tracking-[0.3em] rounded-lg hover:bg-[#00E5FF] hover:text-[#131313] hover:border-[#00E5FF] transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.2)]">
                    Ver Detalles
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </section>
  );
}
