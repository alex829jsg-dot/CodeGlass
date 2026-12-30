# AGENTS.project.md — CodeGlass Studio

## Identidad del proyecto
- **Nombre:** CodeGlass Studio
- **Objetivo:** Asistente web de código con interfaz Liquid Glass y rotación automática real entre modelos gratuitos compatibles con OpenAI (Google AI Studio, Groq y OpenRouter).
- **Plataforma:** Web / Móvil (GitHub Pages, sin backend).
- **Archivo principal:** `index.html` (estructura plana en la raíz del repo para subida directa desde móvil).

## Reglas específicas
- Sin modo demo, sin simulaciones y sin respuestas falsas.
- Toda petición de red va por HTTPS a endpoints reales con timeout (`20000 ms`) y rotación automática ante HTTP `429`, errores de red o respuestas vacías.
- Las claves API se guardan únicamente en el `localStorage` del navegador del usuario.
