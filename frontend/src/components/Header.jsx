import React from 'react';

export default function Header({ activeTab, setActiveTab }) {
  return (
    <header className="glass-card sticky top-0 z-50 border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">Portal de Experto</h1>
              <p className="text-sm text-slate-500">Análisis de Habilidades con IA</p>
            </div>
          </div>
          <nav className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('perfil')}
              className={`px-6 py-2.5 rounded-xl font-semibold transition-all ${
                activeTab === 'perfil'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Mi Perfil
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('analisis')}
              className={`px-6 py-2.5 rounded-xl font-semibold transition-all ${
                activeTab === 'analisis'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Análisis IA
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
