# AGENTS.project.md — CodeGlass Studio

## Identidad del proyecto
- **Nombre:** CodeGlass Studio
- **Objetivo:** Asistente web de código con interfaz Liquid Glass y rotación automática real entre modelos gratuitos compatibles con OpenAI (Google AI Studio, Groq y OpenRouter).
- **Plataforma objetivo:** Android y teléfonos únicamente. GitHub Pages se mantiene como origen web para el wrapper Capacitor; no diseñar experiencia de escritorio.
- **Archivo principal:** `index.html` (estructura plana en la raíz del repo para subida directa desde móvil).

## Reglas específicas
- Sin modo demo, sin simulaciones y sin respuestas falsas.
- Prioriza navegación táctil, áreas de toque cómodas, safe areas Android, teclado virtual y composición de pantalla vertical.
- No añadas breakpoints ni patrones de interfaz de escritorio; el diseño es mobile-only.
- Toda petición de red va por HTTPS a endpoints reales con timeout (`20000 ms`) y rotación automática ante HTTP `429`, errores de red o respuestas vacías.
- Las claves API se guardan únicamente en el `localStorage` del navegador del usuario.
