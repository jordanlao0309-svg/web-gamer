import React, { useEffect, useState } from 'react';

export default function Header() {
  const [currentPath, setCurrentPath] = useState('/');

  useEffect(() => {
    setCurrentPath(window.location.pathname || '/');
  }, []);

  const isCatalog = currentPath === '/catalog';
  const isHome = currentPath === '/' || currentPath === '/index.html';

  return (
    <header className="fixed top-0 left-0 w-full z-50 surface-glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <a href="/" className="text-xl font-black tracking-[0.3em] uppercase text-white">
            GAME<span className="text-primary">ZONE</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-[0.14em] uppercase">
            <a
              href="/#news"
              className={`transition-colors ${isCatalog ? 'text-slate-400' : 'text-primary border-b-2 border-primary pb-1'}`}
            >
              Noticias
            </a>
            <a
              href="/catalog"
              className={`transition-colors ${isCatalog ? 'text-primary border-b-2 border-primary pb-1' : 'text-slate-400 hover:text-white'}`}
            >
              Catálogo
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Buscar juego..."
              className="w-72 rounded-full border border-white/10 bg-white/5 py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-[#00e5ff] focus:ring-2 focus:ring-[#00e5ff]/20 focus:outline-none transition"
            />
          </div>

          <a href="#" className="text-sm font-medium text-white hover:text-primary transition-colors">
            Login
          </a>
          <a href="#" className="btn-primary rounded-full px-6 py-2 text-sm font-semibold">
            REGISTRO
          </a>
        </div>
      </div>
    </header>
  );
}
