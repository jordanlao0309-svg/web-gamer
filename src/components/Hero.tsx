import React from 'react';

export default function Hero() {
  return (
    <section className="relative min-h-[140vh] flex items-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="public/Logo.png"
          alt="Cyberpunk City Background"
          className="w-full h-full object-cover object-[50%_90%] opacity-70 brightness-90"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,229,255,0.14),_transparent_18%),radial-gradient(circle_at_90%_20%,_rgba(157,78,221,0.12),_transparent_16%),linear-gradient(180deg,rgba(7,10,18,0.9),rgba(7,10,18,0.35))]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070A] via-[#05070A]/80 to-transparent w-3/4" />
      </div>

      <div className="relative z-10 flex flex-col items-start justify-center min-h-[80vh] px-8 md:px-16 py-12">
        <div className="inline-flex items-center gap-2 bg-[#00E5FF]/10 border border-[#00E5FF]/20 rounded-full px-4 py-1.5 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse"></span>
          <span className="text-[#00E5FF] font-bold tracking-wider text-xs uppercase italic">Lanzamiento Destacado</span>
        </div>

        <h1 className="text-5xl md:text-8xl font-black text-white mb-4 tracking-tighter uppercase italic leading-[0.9]">
          Neon Syndicate:
          <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] via-[#9D4EDD] to-[#2ECC71] drop-shadow-[0_0_15px_rgba(0,229,255,0.4)]">Overdrive</span>
        </h1>

        <p className="max-w-xl text-lg text-gray-400 mb-10 leading-relaxed font-medium">
          Experimenta la evolución del combate táctico en un mundo dominado por megacorporaciones. Precisión milimétrica, gráficos de última generación y una banda sonora envolvente.
        </p>

        <div className="flex flex-wrap gap-4">
          <button className="bg-[#00E5FF] text-[#131313] px-8 py-4 rounded-sm font-black uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(0,229,255,0.4)] active:scale-95">
            Reservar ahora →
          </button>
          <button className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-all duration-300">
            Ver tráiler
          </button>
        </div>
      </div>

      {/* Floating Chat Button */}
      <button className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-brand-cyan rounded-lg flex items-center justify-center glow-cyan hover:scale-105 transition-transform text-brand-darker">
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd"></path></svg>
      </button>
    </section>
  );
}
