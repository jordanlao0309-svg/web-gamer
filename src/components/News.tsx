import React from 'react';

export default function News() {
  return (
    <section id="news" className="max-w-7xl mx-auto px-4 py-20 scroll-mt-28">
      <div className="flex items-center gap-3 mb-10">
        <span className="w-2 h-2 rounded-full bg-brand-pink glow-pink"></span>
        <h2 className="text-2xl font-bold tracking-wider">ÚLTIMAS NOTICIAS</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main News Card */}
        <div className="lg:col-span-2 bg-brand-surface rounded-xl overflow-hidden border border-white/5 hover:border-white/10 transition-colors group cursor-pointer flex flex-col h-[400px]">
          <div className="h-2/3 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=2070&auto=format&fit=crop" 
              alt="Gaming Keyboard" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="p-6 h-1/3 flex flex-col justify-center">
            <span className="text-brand-pink text-xs font-bold tracking-widest mb-2 uppercase">Torneo Mundial</span>
            <h3 className="text-xl font-bold mb-2 group-hover:text-brand-cyan transition-colors">Sigue las finales de la GameZone Pro League este fin de semana</h3>
            <p className="text-sm text-gray-400 line-clamp-2">Los mejores equipos del mundo se enfrentan por un premio de $1M en una arena digital sin precedentes.</p>
          </div>
        </div>

        {/* Secondary News Cards */}
        <div className="flex flex-col gap-6">
          <div className="bg-brand-surface rounded-xl p-4 border border-white/5 hover:border-white/10 transition-colors flex gap-4 items-center group cursor-pointer h-[188px]">
            <img 
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop" 
              alt="Update" 
              className="w-24 h-24 object-cover rounded-lg"
            />
            <div>
              <span className="text-brand-cyan text-[10px] font-bold tracking-widest uppercase mb-1 block">Actualización 2.0</span>
              <h4 className="text-sm font-bold group-hover:text-brand-cyan transition-colors mb-2 leading-snug">Nuevos mapas y balance de armas en el parche de hoy</h4>
              <span className="text-xs text-gray-500">Publicado hace 2 horas</span>
            </div>
          </div>

          <div className="bg-brand-surface rounded-xl p-4 border border-white/5 hover:border-white/10 transition-colors flex gap-4 items-center group cursor-pointer h-[188px]">
            <img 
              src="https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=1974&auto=format&fit=crop" 
              alt="Community" 
              className="w-24 h-24 object-cover rounded-lg"
            />
            <div>
              <span className="text-green-400 text-[10px] font-bold tracking-widest uppercase mb-1 block">Comunidad</span>
              <h4 className="text-sm font-bold group-hover:text-brand-cyan transition-colors mb-2 leading-snug">Inscríbete en la beta cerrada de Chrono-Shift</h4>
              <span className="text-xs text-gray-500">Quedan pocas plazas disponibles</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
