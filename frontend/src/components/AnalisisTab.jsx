import React from 'react';
import RadarChart from './RadarChart';
import { downloadHTMLAsPDF, openPrintView } from '../utils/pdfExport';

export default function AnalisisTab({
  formData,
  analysisResult,
  onGoToPerfil,
  onRegenerate,
  onDownloadPDF,
  onDownloadHTML,
  isAnalyzing,
  isGeneratingPDF,
}) {
  if (!analysisResult) {
    return (
      <div className="space-y-8">
        <div className="glass-card rounded-3xl p-16 text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center">
            <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-slate-700 mb-2">Sin Análisis Generado</h3>
          <p className="text-slate-500 mb-6">Completa tu perfil y genera tu análisis de habilidades con IA</p>
          <button
            type="button"
            onClick={onGoToPerfil}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            Ir a Mi Perfil
          </button>
        </div>
      </div>
    );
  }

  const hex = analysisResult.hexagonoHabilidades;
  const fortalezas = analysisResult.fortalezas;
  const areasMejora = analysisResult.areasMejora;
  const operasMejorEn = analysisResult.operasMejorEn;
  const planDesarrollo = analysisResult.planDesarrollo;
  const clientesActuales = analysisResult.clientesActuales || [];
  const clientesPotenciales = analysisResult.clientesPotenciales || [];

  return (
    <div className="space-y-8">
      <div className="glass-card rounded-3xl p-8 card-hover border-l-4 border-blue-500">
        <h2 className="text-2xl font-bold gradient-text mb-4">Ficha Técnica del Experto</h2>
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white text-2xl font-bold shrink-0">
            {(formData.nombre || '').split(' ').map((n) => n[0]).join('').slice(0, 2)}
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800">{formData.nombre}</h3>
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-2 ${
                formData.expertiz === 'Junior'
                  ? 'bg-green-100 text-green-700'
                  : formData.expertiz === 'Middle'
                    ? 'bg-blue-100 text-blue-700'
                    : formData.expertiz === 'Senior'
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-amber-100 text-amber-700'
              }`}
            >
              {formData.expertiz}
            </span>
            <p className="text-slate-600 mt-3 leading-relaxed">{analysisResult.resumenEjecutivo}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {hex && (
          <div className="glass-card rounded-3xl p-6 card-hover">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                </svg>
              </span>
              Hexágono de Habilidades
            </h3>
            <RadarChart skills={hex.actual} idealSkills={hex.ideal} />
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-blue-500" />
                <span className="text-sm text-slate-600">Tu perfil actual</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-emerald-500 opacity-50" />
                <span className="text-sm text-slate-600">Perfil Senior ideal</span>
              </div>
            </div>
          </div>
        )}

        {fortalezas && (
          <div className="glass-card rounded-3xl p-6 card-hover">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </span>
              Fortalezas Identificadas
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-emerald-600 uppercase tracking-wide mb-2">Profesionales</h4>
                <div className="flex flex-wrap gap-2">
                  {(fortalezas.profesionales || []).map((f, i) => (
                    <span key={i} className="px-3 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-medium">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-teal-600 uppercase tracking-wide mb-2">Soft Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {(fortalezas.softSkills || []).map((f, i) => (
                    <span key={i} className="px-3 py-2 bg-teal-50 text-teal-700 rounded-xl text-sm font-medium">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {areasMejora && (
          <div className="glass-card rounded-3xl p-6 card-hover">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </span>
              Áreas de Mejora
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-amber-600 uppercase tracking-wide mb-2">Profesionales</h4>
                <div className="space-y-2">
                  {(areasMejora.profesionales || []).map((a, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl">
                      <div className="w-2 h-2 rounded-full bg-amber-500" />
                      <span className="text-sm text-amber-800">{a}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-orange-600 uppercase tracking-wide mb-2">Soft Skills</h4>
                <div className="space-y-2">
                  {(areasMejora.softSkills || []).map((a, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl">
                      <div className="w-2 h-2 rounded-full bg-orange-500" />
                      <span className="text-sm text-orange-800">{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {operasMejorEn && (
          <div className="glass-card rounded-3xl p-6 card-hover">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </span>
              Operas Mejor En
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-violet-50 rounded-xl">
                <h4 className="text-sm font-semibold text-violet-600 mb-2">Entorno Laboral Ideal</h4>
                <p className="text-sm text-violet-800">{operasMejorEn.entornoLaboral}</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl">
                <h4 className="text-sm font-semibold text-purple-600 mb-2">Estilo de Trabajo</h4>
                <p className="text-sm text-purple-800">{operasMejorEn.estiloTrabajo}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-violet-600 uppercase tracking-wide mb-2">Tipos de Proyectos</h4>
                <div className="flex flex-wrap gap-2">
                  {(operasMejorEn.tipoProyectos || []).map((t, i) => (
                    <span key={i} className="px-3 py-1 bg-violet-100 text-violet-700 rounded-lg text-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-purple-600 uppercase tracking-wide mb-2">Tipos de Clientes</h4>
                <div className="flex flex-wrap gap-2">
                  {(operasMejorEn.tipoClientes || []).map((t, i) => (
                    <span key={i} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {planDesarrollo && (
        <div className="glass-card rounded-3xl p-6 card-hover">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
            </span>
            Plan de Desarrollo
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">1</span>
                </div>
                <h4 className="font-bold text-cyan-700">Corto Plazo</h4>
              </div>
              <div className="space-y-3">
                {(planDesarrollo.cortoplazo || []).map((item, i) => (
                  <div key={i} className="p-3 bg-white rounded-xl shadow-sm">
                    <p className="font-semibold text-slate-800 text-sm">{item.habilidad}</p>
                    <p className="text-xs text-slate-500 mt-1">{item.recurso}</p>
                    <span className="inline-block mt-2 px-2 py-0.5 bg-cyan-100 text-cyan-700 rounded text-xs">
                      {item.duracion}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-5 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">2</span>
                </div>
                <h4 className="font-bold text-blue-700">Medio Plazo</h4>
              </div>
              <div className="space-y-3">
                {(planDesarrollo.medioplazo || []).map((item, i) => (
                  <div key={i} className="p-3 bg-white rounded-xl shadow-sm">
                    <p className="font-semibold text-slate-800 text-sm">{item.habilidad}</p>
                    <p className="text-xs text-slate-500 mt-1">{item.recurso}</p>
                    <span className="inline-block mt-2 px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">
                      {item.duracion}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-5 bg-gradient-to-br from-indigo-50 to-violet-50 rounded-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">3</span>
                </div>
                <h4 className="font-bold text-indigo-700">Largo Plazo</h4>
              </div>
              <div className="space-y-3">
                {(planDesarrollo.largoplazo || []).map((item, i) => (
                  <div key={i} className="p-3 bg-white rounded-xl shadow-sm">
                    <p className="font-semibold text-slate-800 text-sm">{item.habilidad}</p>
                    <p className="text-xs text-slate-500 mt-1">{item.recurso}</p>
                    <span className="inline-block mt-2 px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded text-xs">
                      {item.duracion}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card rounded-3xl p-6 card-hover">
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </span>
            Clientes que te Buscan Hoy
          </h3>
          <div className="space-y-4">
            {clientesActuales.map((cliente, i) => (
              <div key={i} className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-green-800">{cliente.tipo}</h4>
                    <p className="text-sm text-green-600">{cliente.industria}</p>
                    <p className="text-sm text-slate-600 mt-2"><strong>Necesitan:</strong> {cliente.necesidad}</p>
                    <p className="text-sm text-emerald-700 mt-1"><strong>Te eligen por:</strong> {cliente.porqueTeEligen}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 card-hover">
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </span>
            Clientes que Podrían Buscarte
          </h3>
          <div className="space-y-4">
            {clientesPotenciales.map((cliente, i) => (
              <div key={i} className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-800">{cliente.tipo}</h4>
                    <p className="text-sm text-blue-600">{cliente.industria}</p>
                    <p className="text-sm text-slate-600 mt-2"><strong>Necesitan:</strong> {cliente.necesidad}</p>
                    <p className="text-sm text-cyan-700 mt-1"><strong>Para atraerlos, mejora:</strong> {cliente.queNecesitasMejorar}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4 flex-wrap">
        <button
          type="button"
          onClick={onDownloadPDF}
          disabled={isGeneratingPDF}
          className={`px-8 py-4 rounded-2xl font-bold transition-all flex items-center gap-3 ${
            isGeneratingPDF
              ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:from-emerald-700 hover:to-teal-700'
          }`}
        >
          {isGeneratingPDF ? (
            <>
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Abriendo...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Imprimir / Guardar PDF
            </>
          )}
        </button>
        <button
          type="button"
          onClick={onDownloadHTML}
          className="px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center gap-3 shadow-lg shadow-blue-500/30 hover:shadow-xl"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Descargar Documento
        </button>
        <button
          type="button"
          onClick={onRegenerate}
          disabled={isAnalyzing}
          className="px-6 py-4 bg-gradient-to-r from-slate-600 to-slate-700 text-white rounded-2xl font-bold hover:from-slate-700 hover:to-slate-800 transition-all flex items-center gap-3"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Regenerar Análisis
        </button>
      </div>

      <p className="text-center text-sm text-slate-500 mt-4">
        💡 <strong>Tip:</strong> Usa &quot;Imprimir / Guardar PDF&quot; para abrir la vista de impresión y selecciona &quot;Guardar como PDF&quot; como destino.
        También puedes usar &quot;Descargar Documento&quot; para obtener el archivo HTML que puedes abrir en cualquier navegador.
      </p>
    </div>
  );
}
