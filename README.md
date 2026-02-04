# Portal de Experto - Análisis de Habilidades con IA

Aplicación para generar fichas técnicas y análisis de perfil profesional usando IA (Anthropic Claude).

## Estructura del proyecto

- **`backend/`** – API en Node.js (Express) que recibe el perfil y llama a Anthropic. La clave de API se mantiene en el servidor.
- **`frontend/`** – Interfaz en React (Vite) con formulario de perfil, análisis y descarga de documento/PDF.

## Requisitos

- Node.js 18+
- Cuenta en [Anthropic](https://www.anthropic.com/) y API key

## Instalación y ejecución

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edita `backend/.env` y añade tu clave:

```
PORT=3001
ANTHROPIC_API_KEY=sk-ant-...
```

Inicia el servidor:

```bash
npm run dev
```

El backend quedará en `http://localhost:3001`.

### 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

El frontend quedará en `http://localhost:5173`. Las peticiones a `/api` se redirigen al backend por el proxy de Vite.

### 3. Uso

1. Abre `http://localhost:5173` en el navegador.
2. Completa **Mi Perfil** (nombre, categorías, objetivos, semblanza, experiencia, etc.).
3. Opcional: sube resultado de test de personalidad (imagen, PDF o texto).
4. Pulsa **Generar Análisis Habilidades**.
5. En **Análisis IA** revisa el resultado y usa **Imprimir / Guardar PDF** o **Descargar Documento** (HTML).

## Scripts

| Carpeta   | Comando     | Descripción              |
|----------|-------------|--------------------------|
| backend  | `npm run dev` | Servidor con recarga     |
| backend  | `npm start`   | Servidor producción     |
| frontend | `npm run dev` | Dev con hot reload       |
| frontend | `npm run build` | Build para producción |
| frontend | `npm run preview` | Vista previa del build |

## Variables de entorno

- **Backend (`.env`)**  
  - `PORT`: Puerto del servidor (por defecto 3001).  
  - `ANTHROPIC_API_KEY`: Clave de API de Anthropic (obligatoria para el análisis).

- **Frontend (opcional)**  
  - `VITE_API_URL`: URL base del backend. En desarrollo no hace falta si usas el proxy (por defecto llama a `/api`).
