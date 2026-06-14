import React from 'react';

export default function Stats() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Stat 1 */}
        <div className="bg-brand-surface border border-white/5 rounded-xl p-10 flex flex-col items-center text-center hover:border-white/10 transition-colors">
          <svg className="w-8 h-8 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <div className="text-4xl md:text-5xl font-black mb-2">2.5M+</div>
          <div className="text-sm text-gray-400 font-medium">Usuarios Activos</div>
        </div>

        {/* Stat 2 */}
        <div className="bg-brand-surface border border-white/5 rounded-xl p-10 flex flex-col items-center text-center hover:border-white/10 transition-colors">
          <svg className="w-8 h-8 text-brand-pink mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="text-4xl md:text-5xl font-black mb-2">500+</div>
          <div className="text-sm text-gray-400 font-medium">Juegos Élite</div>
        </div>

        {/* Stat 3 */}
        <div className="bg-brand-surface border border-white/5 rounded-xl p-10 flex flex-col items-center text-center hover:border-white/10 transition-colors">
          <svg className="w-8 h-8 text-green-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <div className="text-4xl md:text-5xl font-black mb-2">0.02ms</div>
          <div className="text-sm text-gray-400 font-medium">Latencia de Red</div>
        </div>

      </div>
    </section>
  );
}
