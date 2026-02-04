const expertizColors = {
  Junior: '#22c55e',
  Middle: '#3b82f6',
  Senior: '#a855f7',
  Expert: '#f59e0b',
};

export function generatePDFContent(formData, analysisResult) {
  const badgeColor = expertizColors[formData.expertiz] || '#3b82f6';

  const htmlContent = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ficha Técnica - ${formData.nombre}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.6; background: #fff; }
    .page { max-width: 800px; margin: 0 auto; padding: 40px; page-break-after: always; }
    .page:last-child { page-break-after: avoid; }
    .header { background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); color: white; padding: 30px 40px; margin: -40px -40px 30px -40px; text-align: center; }
    .header h1 { font-size: 28px; font-weight: 800; margin-bottom: 8px; }
    .header p { font-size: 14px; opacity: 0.9; }
    .page-header { background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); color: white; padding: 15px 40px; margin: -40px -40px 30px -40px; text-align: center; }
    .page-header h2 { font-size: 20px; font-weight: 700; }
    .profile-box { background: #f8fafc; border-radius: 12px; padding: 24px; margin-bottom: 24px; display: flex; align-items: flex-start; gap: 20px; }
    .profile-avatar { width: 70px; height: 70px; background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%); border-radius: 16px; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px; font-weight: 700; flex-shrink: 0; }
    .profile-info h2 { font-size: 22px; font-weight: 700; margin-bottom: 8px; }
    .badge { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; color: white; margin-right: 8px; }
    .categories { color: #64748b; font-size: 13px; margin-top: 8px; }
    .section { margin-bottom: 24px; }
    .section-title { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
    .section-title .bar { width: 4px; height: 20px; border-radius: 2px; }
    .section-title h3 { font-size: 16px; font-weight: 700; color: #1e293b; }
    .section-content { color: #475569; font-size: 14px; }
    .skills-grid { display: grid; gap: 12px; }
    .skill-row { display: flex; align-items: center; gap: 12px; }
    .skill-label { width: 100px; font-size: 13px; font-weight: 500; color: #1e293b; }
    .skill-bar-container { flex: 1; height: 12px; background: #e2e8f0; border-radius: 6px; position: relative; overflow: visible; }
    .skill-bar-ideal { position: absolute; top: 0; left: 0; height: 100%; background: rgba(16, 185, 129, 0.3); border-radius: 6px; border: 2px dashed #10b981; }
    .skill-bar-actual { position: absolute; top: 0; left: 0; height: 100%; background: linear-gradient(90deg, #1e40af 0%, #3b82f6 100%); border-radius: 6px; }
    .skill-value { width: 45px; font-size: 12px; font-weight: 600; color: #1e40af; text-align: right; }
    .legend { display: flex; gap: 20px; margin-bottom: 16px; font-size: 12px; }
    .legend-item { display: flex; align-items: center; gap: 6px; }
    .legend-color { width: 16px; height: 12px; border-radius: 3px; }
    .tag-list { display: flex; flex-wrap: wrap; gap: 8px; }
    .tag { padding: 6px 12px; border-radius: 8px; font-size: 13px; font-weight: 500; }
    .bullet-list { list-style: none; padding: 0; }
    .bullet-list li { position: relative; padding-left: 20px; margin-bottom: 8px; font-size: 14px; }
    .bullet-list li::before { content: ''; position: absolute; left: 0; top: 8px; width: 8px; height: 8px; border-radius: 50%; }
    .plan-section { margin-bottom: 20px; }
    .plan-title { font-size: 14px; font-weight: 600; margin-bottom: 10px; padding: 6px 12px; border-radius: 6px; display: inline-block; }
    .plan-item { background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; margin-bottom: 8px; }
    .plan-item h4 { font-size: 14px; font-weight: 600; color: #1e293b; margin-bottom: 4px; }
    .plan-item p { font-size: 12px; color: #64748b; margin-bottom: 2px; }
    .plan-item .duration { display: inline-block; padding: 2px 8px; background: #f1f5f9; border-radius: 4px; font-size: 11px; color: #475569; margin-top: 4px; }
    .client-card { background: #f8fafc; border-radius: 10px; padding: 16px; margin-bottom: 12px; }
    .client-card.potential { background: #eff6ff; }
    .client-card h4 { font-size: 15px; font-weight: 600; color: #1e293b; margin-bottom: 4px; }
    .client-card .industry { font-size: 13px; font-weight: 500; margin-bottom: 8px; }
    .client-card p { font-size: 13px; color: #475569; margin-bottom: 4px; }
    .two-columns { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .info-box { background: #f8fafc; border-radius: 10px; padding: 16px; margin-bottom: 12px; }
    .info-box h4 { font-size: 13px; font-weight: 600; color: #6366f1; margin-bottom: 8px; }
    .info-box p { font-size: 13px; color: #475569; }
    .footer { text-align: center; padding-top: 30px; border-top: 1px solid #e2e8f0; margin-top: 30px; color: #94a3b8; font-size: 12px; }
    @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } .page { padding: 20px; } .header, .page-header { margin: -20px -20px 20px -20px; } }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <h1>FICHA TÉCNICA DEL EXPERTO</h1>
      <p>Análisis de Perfil Profesional con IA</p>
    </div>
    <div class="profile-box">
      <div class="profile-avatar">${(formData.nombre || '').split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}</div>
      <div class="profile-info">
        <h2>${formData.nombre || 'Nombre no especificado'}</h2>
        <span class="badge" style="background: ${badgeColor}">${formData.expertiz}</span>
        <div class="categories">${(formData.categorias || []).join(' • ') || 'Sin categorías'}</div>
      </div>
    </div>
    ${analysisResult?.resumenEjecutivo ? `<div class="section"><div class="section-title"><div class="bar" style="background: #1e40af"></div><h3>Resumen Ejecutivo</h3></div><div class="section-content">${analysisResult.resumenEjecutivo}</div></div>` : ''}
    ${formData.semblanza ? `<div class="section"><div class="section-title"><div class="bar" style="background: #64748b"></div><h3>Semblanza</h3></div><div class="section-content">${formData.semblanza}</div></div>` : ''}
    ${formData.experiencia ? `<div class="section"><div class="section-title"><div class="bar" style="background: #1e40af"></div><h3>Experiencia Profesional</h3></div><div class="section-content">${formData.experiencia}</div></div>` : ''}
    ${formData.diplomas ? `<div class="section"><div class="section-title"><div class="bar" style="background: #10b981"></div><h3>Diplomas y Certificaciones</h3></div><div class="section-content">${formData.diplomas}</div></div>` : ''}
    ${(formData.objetivosClientes || []).length > 0 ? `<div class="section"><div class="section-title"><div class="bar" style="background: #f59e0b"></div><h3>Objetivos de Clientes que Atiendo</h3></div><ul class="bullet-list">${formData.objetivosClientes.map((obj) => `<li style="color: #475569;"><span style="position:absolute;left:0;top:8px;width:8px;height:8px;border-radius:50%;background:#f59e0b;"></span>${obj}</li>`).join('')}</ul></div>` : ''}
  </div>
  <div class="page">
    <div class="page-header"><h2>ANÁLISIS DE HABILIDADES</h2></div>
    ${analysisResult?.hexagonoHabilidades ? `
    <div class="section">
      <div class="section-title"><div class="bar" style="background: #1e40af"></div><h3>Hexágono de Habilidades</h3></div>
      <div class="legend">
        <div class="legend-item"><div class="legend-color" style="background: linear-gradient(90deg, #1e40af, #3b82f6)"></div><span>Tu perfil actual</span></div>
        <div class="legend-item"><div class="legend-color" style="background: rgba(16,185,129,0.3); border: 2px dashed #10b981"></div><span>Perfil Senior ideal</span></div>
      </div>
      <div class="skills-grid">
        ${Object.keys(analysisResult.hexagonoHabilidades.actual || {}).map(
          (skill) => `
        <div class="skill-row">
          <div class="skill-label">${skill}</div>
          <div class="skill-bar-container">
            <div class="skill-bar-ideal" style="width: ${(analysisResult.hexagonoHabilidades.ideal || {})[skill]}%"></div>
            <div class="skill-bar-actual" style="width: ${analysisResult.hexagonoHabilidades.actual[skill]}%"></div>
          </div>
          <div class="skill-value">${analysisResult.hexagonoHabilidades.actual[skill]}%</div>
        </div>`
        ).join('')}
      </div>
    </div>
    ` : ''}
    <div class="two-columns">
      ${analysisResult?.fortalezas ? `<div class="section"><div class="section-title"><div class="bar" style="background: #10b981"></div><h3>Fortalezas</h3></div><p style="font-size:12px;color:#10b981;font-weight:600;margin-bottom:8px;">PROFESIONALES</p><div class="tag-list" style="margin-bottom:12px;">${(analysisResult.fortalezas.profesionales || []).map((f) => `<span class="tag" style="background:#d1fae5;color:#065f46;">${f}</span>`).join('')}</div><p style="font-size:12px;color:#0d9488;font-weight:600;margin-bottom:8px;">SOFT SKILLS</p><div class="tag-list">${(analysisResult.fortalezas.softSkills || []).map((f) => `<span class="tag" style="background:#ccfbf1;color:#115e59;">${f}</span>`).join('')}</div></div>` : ''}
      ${analysisResult?.areasMejora ? `<div class="section"><div class="section-title"><div class="bar" style="background: #f59e0b"></div><h3>Áreas de Mejora</h3></div><p style="font-size:12px;color:#f59e0b;font-weight:600;margin-bottom:8px;">PROFESIONALES</p><ul class="bullet-list" style="margin-bottom:12px;">${(analysisResult.areasMejora.profesionales || []).map((a) => `<li><span style="position:absolute;left:0;top:8px;width:8px;height:8px;border-radius:50%;background:#f59e0b;"></span>${a}</li>`).join('')}</ul><p style="font-size:12px;color:#ea580c;font-weight:600;margin-bottom:8px;">SOFT SKILLS</p><ul class="bullet-list">${(analysisResult.areasMejora.softSkills || []).map((a) => `<li><span style="position:absolute;left:0;top:8px;width:8px;height:8px;border-radius:50%;background:#ea580c;"></span>${a}</li>`).join('')}</ul></div>` : ''}
    </div>
  </div>
  <div class="page">
    <div class="page-header"><h2>PERFIL DE TRABAJO Y DESARROLLO</h2></div>
    ${analysisResult?.operasMejorEn ? `
    <div class="section">
      <div class="section-title"><div class="bar" style="background: #8b5cf6"></div><h3>Operas Mejor En</h3></div>
      <div class="info-box" style="background:#f5f3ff;"><h4 style="color:#7c3aed;">Entorno Laboral Ideal</h4><p>${analysisResult.operasMejorEn.entornoLaboral}</p></div>
      <div class="info-box" style="background:#faf5ff;"><h4 style="color:#9333ea;">Estilo de Trabajo</h4><p>${analysisResult.operasMejorEn.estiloTrabajo}</p></div>
      <div class="two-columns">
        <div><p style="font-size:12px;color:#7c3aed;font-weight:600;margin-bottom:8px;">TIPOS DE PROYECTOS</p><div class="tag-list">${(analysisResult.operasMejorEn.tipoProyectos || []).map((t) => `<span class="tag" style="background:#ede9fe;color:#5b21b6;">${t}</span>`).join('')}</div></div>
        <div><p style="font-size:12px;color:#9333ea;font-weight:600;margin-bottom:8px;">TIPOS DE CLIENTES</p><div class="tag-list">${(analysisResult.operasMejorEn.tipoClientes || []).map((t) => `<span class="tag" style="background:#f3e8ff;color:#6b21a8;">${t}</span>`).join('')}</div></div>
      </div>
    </div>
    ` : ''}
    ${analysisResult?.planDesarrollo ? `
    <div class="section">
      <div class="section-title"><div class="bar" style="background: #06b6d4"></div><h3>Plan de Desarrollo</h3></div>
      <div class="plan-section"><div class="plan-title" style="background:#ecfeff;color:#0891b2;">📌 Corto Plazo</div>${(analysisResult.planDesarrollo.cortoplazo || []).map((item) => `<div class="plan-item"><h4>${item.habilidad}</h4><p>📚 ${item.recurso}</p><span class="duration">⏱ ${item.duracion}</span></div>`).join('')}</div>
      <div class="plan-section"><div class="plan-title" style="background:#eff6ff;color:#2563eb;">🎯 Medio Plazo</div>${(analysisResult.planDesarrollo.medioplazo || []).map((item) => `<div class="plan-item"><h4>${item.habilidad}</h4><p>📚 ${item.recurso}</p><span class="duration">⏱ ${item.duracion}</span></div>`).join('')}</div>
      <div class="plan-section"><div class="plan-title" style="background:#eef2ff;color:#4f46e5;">🚀 Largo Plazo</div>${(analysisResult.planDesarrollo.largoplazo || []).map((item) => `<div class="plan-item"><h4>${item.habilidad}</h4><p>📚 ${item.recurso}</p><span class="duration">⏱ ${item.duracion}</span></div>`).join('')}</div>
    </div>
    ` : ''}
  </div>
  <div class="page">
    <div class="page-header"><h2>PERFIL DE CLIENTES</h2></div>
    ${analysisResult?.clientesActuales?.length ? `<div class="section"><div class="section-title"><div class="bar" style="background: #10b981"></div><h3>Clientes que te Buscan Hoy</h3></div>${analysisResult.clientesActuales.map((cliente) => `<div class="client-card"><h4>🏢 ${cliente.tipo}</h4><div class="industry" style="color:#10b981;">${cliente.industria}</div><p><strong>Necesitan:</strong> ${cliente.necesidad}</p><p><strong>Te eligen por:</strong> ${cliente.porqueTeEligen}</p></div>`).join('')}</div>` : ''}
    ${analysisResult?.clientesPotenciales?.length ? `<div class="section"><div class="section-title"><div class="bar" style="background: #3b82f6"></div><h3>Clientes que Podrían Buscarte</h3></div>${analysisResult.clientesPotenciales.map((cliente) => `<div class="client-card potential"><h4>🏢 ${cliente.tipo}</h4><div class="industry" style="color:#3b82f6;">${cliente.industria}</div><p><strong>Necesitan:</strong> ${cliente.necesidad}</p><p><strong>Para atraerlos, mejora:</strong> ${cliente.queNecesitasMejorar}</p></div>`).join('')}</div>` : ''}
    <div class="footer">
      <p>Generado el ${new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      <p>Portal de Experto - Análisis con IA</p>
    </div>
  </div>
</body>
</html>`;

  return htmlContent;
}

export function downloadHTMLAsPDF(formData, analysisResult) {
  const htmlContent = generatePDFContent(formData, analysisResult);
  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Ficha_Tecnica_${(formData.nombre || 'experto').replace(/\s+/g, '_')}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function openPrintView(formData, analysisResult) {
  const htmlContent = generatePDFContent(formData, analysisResult);
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.onload = () => {
      setTimeout(() => printWindow.print(), 500);
    };
  }
}
