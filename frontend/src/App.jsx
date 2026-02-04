import React, { useState, useRef } from 'react';
import Header from './components/Header';
import PerfilTab from './components/PerfilTab';
import AnalisisTab from './components/AnalisisTab';
import { generateAnalysis } from './api/analyze';
import { openPrintView, downloadHTMLAsPDF } from './utils/pdfExport';

const initialFormData = {
  nombre: '',
  expertiz: 'Junior',
  categorias: [],
  objetivosClientes: [],
  semblanza: '',
  experiencia: '',
  diplomas: '',
  serviciosSugeridos: '',
  analisisPersonalidad: '',
};

function getFileBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function App() {
  const [activeTab, setActiveTab] = useState('perfil');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analysisStatus, setAnalysisStatus] = useState('');
  const [personalityFile, setPersonalityFile] = useState(null);
  const [personalityFilePreview, setPersonalityFilePreview] = useState(null);
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState(initialFormData);

  const generateAnalysisHandler = async () => {
    if (!formData.nombre || formData.categorias.length === 0) {
      alert('Por favor completa al menos el nombre y selecciona categorías de servicio');
      return;
    }
    setIsAnalyzing(true);
    setAnalysisStatus('Preparando datos...');
    try {
      let filePayload = null;
      if (personalityFile && personalityFilePreview?.type === 'image') {
        setAnalysisStatus('Procesando imagen...');
        const base64 = await getFileBase64(personalityFile);
        filePayload = { type: 'image', mediaType: personalityFile.type, base64 };
      } else if (personalityFile && personalityFilePreview?.type === 'pdf') {
        setAnalysisStatus('Procesando PDF...');
        const base64 = await getFileBase64(personalityFile);
        filePayload = { type: 'pdf', mediaType: 'application/pdf', base64 };
      }
      setAnalysisStatus('Analizando perfil con IA...');
      const result = await generateAnalysis(formData, filePayload);
      setAnalysisResult(result);
      setAnalysisStatus('¡Análisis completado!');
      setActiveTab('analisis');
    } catch (err) {
      console.error('Error generating analysis:', err);
      alert(err.message || 'Error al generar el análisis. Por favor intenta de nuevo.');
    } finally {
      setIsAnalyzing(false);
      setAnalysisStatus('');
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'application/pdf', 'text/plain'];
    if (!allowedTypes.includes(file.type)) {
      alert('Por favor sube una imagen (PNG, JPG), PDF o archivo de texto (.txt)');
      return;
    }
    setPersonalityFile(file);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPersonalityFilePreview({ type: 'image', data: e.target.result, name: file.name });
      };
      reader.readAsDataURL(file);
    } else if (file.type === 'application/pdf') {
      setPersonalityFilePreview({ type: 'pdf', name: file.name });
    } else if (file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPersonalityFilePreview({ type: 'text', data: e.target.result, name: file.name });
        setFormData((prev) => ({ ...prev, analisisPersonalidad: e.target.result }));
      };
      reader.readAsText(file);
    }
  };

  const removeFile = () => {
    setPersonalityFile(null);
    setPersonalityFilePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDownloadPDF = () => {
    setIsGeneratingPDF(true);
    try {
      openPrintView(formData, analysisResult);
    } catch (err) {
      console.error('Error generating PDF:', err);
      alert('Error al generar el PDF. Por favor intenta de nuevo.');
    } finally {
      setTimeout(() => setIsGeneratingPDF(false), 1000);
    }
  };

  const handleDownloadHTML = () => {
    try {
      downloadHTMLAsPDF(formData, analysisResult);
    } catch (err) {
      console.error('Error downloading HTML:', err);
      alert('Error al descargar. Por favor intenta de nuevo.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'perfil' && (
          <PerfilTab
            formData={formData}
            setFormData={setFormData}
            personalityFilePreview={personalityFilePreview}
            fileInputRef={fileInputRef}
            onFileUpload={handleFileUpload}
            onRemoveFile={removeFile}
            onGenerateAnalysis={generateAnalysisHandler}
            isAnalyzing={isAnalyzing}
            analysisStatus={analysisStatus}
          />
        )}
        {activeTab === 'analisis' && (
          <AnalisisTab
            formData={formData}
            analysisResult={analysisResult}
            onGoToPerfil={() => setActiveTab('perfil')}
            onRegenerate={generateAnalysisHandler}
            onDownloadPDF={handleDownloadPDF}
            onDownloadHTML={handleDownloadHTML}
            isAnalyzing={isAnalyzing}
            isGeneratingPDF={isGeneratingPDF}
          />
        )}
      </main>
      <footer className="mt-16 py-8 border-t border-slate-200 bg-white/50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-slate-500 text-sm">Portal de Experto • Análisis de Habilidades con IA</p>
        </div>
      </footer>
    </div>
  );
}
