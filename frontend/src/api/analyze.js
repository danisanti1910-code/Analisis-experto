const API_BASE = import.meta.env.VITE_API_URL || '';

export async function generateAnalysis(formData, filePayload) {
  const body = { formData };
  if (filePayload?.base64) {
    body.file = {
      type: filePayload.type,
      mediaType: filePayload.mediaType,
      base64: filePayload.base64,
    };
  }
  const res = await fetch(`${API_BASE}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error al generar el análisis');
  return data;
}
