import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: true }));
app.use(express.json({ limit: '15mb' }));

function buildAnalysisPrompt(formData, hasImage, hasPdf) {
  const imageNote = hasImage ? 'IMPORTANTE: También se ha adjuntado una imagen con los resultados del test de personalidad. Analiza la imagen para extraer información adicional sobre el perfil de personalidad.' : '';
  const pdfNote = hasPdf ? 'IMPORTANTE: También se ha adjuntado un PDF con los resultados del test de personalidad. Analiza el documento para extraer información adicional sobre el perfil de personalidad.' : '';

  return `Eres un experto en análisis de perfiles profesionales y desarrollo de talento. Analiza el siguiente perfil de un experto y genera un análisis completo en formato JSON.

PERFIL DEL EXPERTO:
- Nombre: ${formData.nombre}
- Nivel de Expertiz: ${formData.expertiz}
- Categorías de Servicios: ${formData.categorias?.join(', ') || ''}
- Objetivos de Clientes que Atiende: ${formData.objetivosClientes?.join(', ') || 'No especificado'}
- Semblanza: ${formData.semblanza || 'No especificada'}
- Experiencia Profesional: ${formData.experiencia || 'No especificada'}
- Diplomas y Certificados: ${formData.diplomas || 'No especificados'}
- Servicios que Ofrece: ${formData.serviciosSugeridos || 'No especificados'}
- Análisis de Personalidad (16 personalidades u otro): ${formData.analisisPersonalidad || 'No especificado'}

${imageNote}
${pdfNote}

Genera un análisis JSON con la siguiente estructura exacta (responde SOLO con el JSON, sin texto adicional, sin backticks, sin markdown):
{
  "hexagonoHabilidades": {
    "actual": {
      "Liderazgo": 70,
      "Técnico": 80,
      "Comunicación": 65,
      "Innovación": 75,
      "Gestión": 60,
      "Análisis": 85
    },
    "ideal": {
      "Liderazgo": 90,
      "Técnico": 95,
      "Comunicación": 85,
      "Innovación": 90,
      "Gestión": 85,
      "Análisis": 95
    }
  },
  "fortalezas": {
    "profesionales": ["fortaleza1", "fortaleza2", "fortaleza3"],
    "softSkills": ["skill1", "skill2", "skill3"]
  },
  "areasMejora": {
    "profesionales": ["area1", "area2"],
    "softSkills": ["skill1", "skill2"]
  },
  "operasMejorEn": {
    "tipoProyectos": ["proyecto1", "proyecto2", "proyecto3"],
    "tipoClientes": ["cliente1", "cliente2", "cliente3"],
    "entornoLaboral": "Descripción del entorno laboral ideal",
    "estiloTrabajo": "Descripción del estilo de trabajo"
  },
  "planDesarrollo": {
    "cortoplazo": [
      {"habilidad": "nombre", "recurso": "recurso", "duracion": "tiempo"}
    ],
    "medioplazo": [
      {"habilidad": "nombre", "recurso": "recurso", "duracion": "tiempo"}
    ],
    "largoplazo": [
      {"habilidad": "nombre", "recurso": "recurso", "duracion": "tiempo"}
    ]
  },
  "clientesActuales": [
    {"tipo": "tipo", "industria": "industria", "necesidad": "necesidad", "porqueTeEligen": "razón"}
  ],
  "clientesPotenciales": [
    {"tipo": "tipo", "industria": "industria", "necesidad": "necesidad", "queNecesitasMejorar": "habilidad"}
  ],
  "resumenEjecutivo": "Párrafo de resumen"
}

IMPORTANTE: Los valores numéricos deben ser números entre 0 y 100, ajustados según el nivel de expertiz (${formData.expertiz}). Responde ÚNICAMENTE con el JSON válido.`;
}

app.post('/api/analyze', async (req, res) => {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY no configurada. Crea backend/.env con tu clave.' });
  }

  const { formData, file } = req.body || {};
  if (!formData?.nombre || !Array.isArray(formData.categorias) || formData.categorias.length === 0) {
    return res.status(400).json({ error: 'Faltan nombre o categorías de servicio' });
  }

  let messages = [];

  if (file?.base64 && (file.type === 'image' || file.mediaType?.startsWith('image/'))) {
    messages = [
      {
        role: 'user',
        content: [
          {
            type: 'image',
            source: {
              type: 'base64',
              media_type: file.mediaType || 'image/jpeg',
              data: file.base64,
            },
          },
          { type: 'text', text: buildAnalysisPrompt(formData, true, false) },
        ],
      },
    ];
  } else if (file?.base64 && (file.type === 'pdf' || file.mediaType === 'application/pdf')) {
    messages = [
      {
        role: 'user',
        content: [
          {
            type: 'document',
            source: {
              type: 'base64',
              media_type: 'application/pdf',
              data: file.base64,
            },
          },
          { type: 'text', text: buildAnalysisPrompt(formData, false, true) },
        ],
      },
    ];
  } else {
    messages = [{ role: 'user', content: buildAnalysisPrompt(formData, false, false) }];
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4000,
        messages,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || 'Error al llamar a la API de Anthropic',
        details: data,
      });
    }

    if (data.error) {
      return res.status(500).json({ error: data.error.message || JSON.stringify(data.error) });
    }

    const textBlock = data.content?.find((c) => c.type === 'text');
    const text = textBlock?.text;
    if (!text) {
      return res.status(500).json({ error: 'Respuesta sin contenido de texto' });
    }

    let cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/gi, '').trim();
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (jsonMatch) cleaned = jsonMatch[0];
    const analysis = JSON.parse(cleaned);

    res.json(analysis);
  } catch (err) {
    console.error('Error en /api/analyze:', err);
    res.status(500).json({
      error: err.message || 'Error interno al generar el análisis',
    });
  }
});

app.get('/api/health', (_, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Backend escuchando en http://localhost:${PORT}`);
});
