import React from 'react';
import MultiSelect from './MultiSelect';
import { categoriaOptions, objetivosOptions } from '../constants';

function wordCount(text) {
  return text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0).length;
}

export default function PerfilTab({
  formData,
  setFormData,
  personalityFilePreview,
  fileInputRef,
  onFileUpload,
  onRemoveFile,
  onGenerateAnalysis,
  isAnalyzing,
  analysisStatus,
}) {
  return (
    <div className="space-y-8">
      <div className="glass-card rounded-3xl p-8 card-hover">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
            <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-800">
              {formData.nombre || 'Bienvenido, Experto'}
            </h2>
            <div className="flex items-center gap-3 mt-2">
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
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
              {formData.categorias.slice(0, 2).map((cat, i) => (
                <span key={i} className="px-3 py-1 rounded-full text-sm bg-slate-100 text-slate-600">
                  {cat}
                </span>
              ))}
              {formData.categorias.length > 2 && (
                <span className="text-sm text-slate-500">+{formData.categorias.length - 2} más</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="glass-card rounded-3xl p-6 card-hover">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </span>
              Información Básica
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-2">Nombre Completo</label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 input-focus transition-all"
                  placeholder="Tu nombre completo"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-2">Nivel de Expertiz</label>
                <div className="grid grid-cols-4 gap-2">
                  {['Junior', 'Middle', 'Senior', 'Expert'].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setFormData({ ...formData, expertiz: level })}
                      className={`py-3 rounded-xl font-semibold transition-all ${
                        formData.expertiz === level
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 card-hover" style={{ position: 'relative', zIndex: 30 }}>
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </span>
              Categorías de Servicio
              <span className="text-sm font-normal text-slate-400">(máx. 4)</span>
            </h3>
            <MultiSelect
              options={categoriaOptions}
              selected={formData.categorias}
              onChange={(value) => setFormData({ ...formData, categorias: value })}
              maxItems={4}
              placeholder="Selecciona tus categorías de servicio"
            />
          </div>

          <div className="glass-card rounded-3xl p-6 card-hover" style={{ position: 'relative', zIndex: 20 }}>
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </span>
              Te Buscan Empresas que Quieren
              <span className="text-sm font-normal text-slate-400">(máx. 3)</span>
            </h3>
            <MultiSelect
              options={objetivosOptions}
              selected={formData.objetivosClientes}
              onChange={(value) => setFormData({ ...formData, objetivosClientes: value })}
              maxItems={3}
              placeholder="Selecciona los objetivos de tus clientes"
            />
          </div>

          <div className="glass-card rounded-3xl p-6 card-hover" style={{ position: 'relative', zIndex: 10 }}>
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </span>
              Semblanza
            </h3>
            <div className="relative">
              <textarea
                value={formData.semblanza}
                onChange={(e) => {
                  if (wordCount(e.target.value) <= 120) setFormData({ ...formData, semblanza: e.target.value });
                }}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 input-focus transition-all resize-none h-32"
                placeholder="Describe tu perfil profesional en pocas palabras..."
              />
              <span
                className={`absolute bottom-3 right-3 text-sm ${
                  wordCount(formData.semblanza) > 100 ? 'text-amber-500' : 'text-slate-400'
                }`}
              >
                {wordCount(formData.semblanza)}/120 palabras
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-3xl p-6 card-hover">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center">
                <svg className="w-4 h-4 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              Experiencia Profesional
            </h3>
            <textarea
              value={formData.experiencia}
              onChange={(e) => setFormData({ ...formData, experiencia: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 input-focus transition-all resize-none h-40"
              placeholder="Describe tu experiencia laboral, roles anteriores, logros destacados..."
            />
          </div>

          <div className="glass-card rounded-3xl p-6 card-hover">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center">
                <svg className="w-4 h-4 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
              </span>
              Diplomas y Certificaciones
            </h3>
            <textarea
              value={formData.diplomas}
              onChange={(e) => setFormData({ ...formData, diplomas: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 input-focus transition-all resize-none h-32"
              placeholder="Lista tus títulos, certificaciones y cursos relevantes..."
            />
          </div>

          <div className="glass-card rounded-3xl p-6 card-hover">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-cyan-100 flex items-center justify-center">
                <svg className="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </span>
              Servicios Sugeridos
            </h3>
            <textarea
              value={formData.serviciosSugeridos}
              onChange={(e) => setFormData({ ...formData, serviciosSugeridos: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 input-focus transition-all resize-none h-32"
              placeholder="¿Qué servicios o productos puedes ofrecer?"
            />
          </div>

          <div className="glass-card rounded-3xl p-6 card-hover border-2 border-blue-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </span>
              Análisis de Personalidad Laboral
            </h3>
            <p className="text-sm text-slate-500 mb-3">
              Sube tu resultado de 16personalities, DISC u otro test (imagen, PDF o texto)
            </p>
            <div className="mb-4">
              <input
                type="file"
                ref={fileInputRef}
                onChange={onFileUpload}
                accept="image/png,image/jpeg,image/jpg,image/webp,application/pdf,text/plain"
                className="hidden"
              />
              {!personalityFilePreview ? (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full p-6 border-2 border-dashed border-blue-300 rounded-xl bg-blue-50/50 hover:bg-blue-100/50 hover:border-blue-400 transition-all group"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-semibold text-blue-700">Haz clic para subir archivo</p>
                      <p className="text-xs text-slate-500 mt-1">PNG, JPG, PDF o TXT</p>
                    </div>
                  </div>
                </button>
              ) : (
                <div className="p-4 border-2 border-blue-200 rounded-xl bg-blue-50/50">
                  <div className="flex items-start gap-4">
                    {personalityFilePreview.type === 'image' && (
                      <img
                        src={personalityFilePreview.data}
                        alt="Preview"
                        className="w-20 h-20 object-cover rounded-lg border-2 border-white shadow-md"
                      />
                    )}
                    {personalityFilePreview.type === 'pdf' && (
                      <div className="w-20 h-20 bg-red-100 rounded-lg flex items-center justify-center border-2 border-white shadow-md">
                        <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                    {personalityFilePreview.type === 'text' && (
                      <div className="w-20 h-20 bg-slate-100 rounded-lg flex items-center justify-center border-2 border-white shadow-md">
                        <svg className="w-10 h-10 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="font-semibold text-slate-800 truncate">{personalityFilePreview.name}</p>
                      <p className="text-sm text-slate-500 mt-1">
                        {personalityFilePreview.type === 'image' && 'Imagen cargada'}
                        {personalityFilePreview.type === 'pdf' && 'Documento PDF'}
                        {personalityFilePreview.type === 'text' && 'Archivo de texto'}
                      </p>
                      <div className="flex gap-2 mt-3">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="px-3 py-1.5 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors font-medium"
                        >
                          Cambiar
                        </button>
                        <button
                          type="button"
                          onClick={onRemoveFile}
                          className="px-3 py-1.5 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-medium"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-sm text-slate-400">o escribe directamente</span>
              <div className="flex-1 h-px bg-slate-200" />
            </div>
            <textarea
              value={formData.analisisPersonalidad}
              onChange={(e) => setFormData({ ...formData, analisisPersonalidad: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 input-focus transition-all resize-none h-32"
              placeholder="Ej: INTJ - Arquitecto. Pensadores estratégicos e imaginativos con un plan para todo..."
            />
          </div>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-8 card-hover">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-slate-800">Habilidades que los Clientes Buscan</h3>
            <p className="text-slate-500 mt-1">Genera un análisis completo de tu perfil profesional con IA</p>
          </div>
          <button
            type="button"
            onClick={onGenerateAnalysis}
            disabled={isAnalyzing}
            className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center gap-3 ${
              isAnalyzing
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 hover:scale-105'
            }`}
          >
            {isAnalyzing ? (
              <>
                <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>{analysisStatus || 'Analizando...'}</span>
              </>
            ) : (
              <>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Generar Análisis Habilidades
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
