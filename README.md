# CodeGlass Studio

Asistente de código **Android-first**, con interfaz Liquid Glass y rotación automática entre modelos reales compatibles con OpenAI. La experiencia de producto está diseñada exclusivamente para teléfonos.

- **Google AI Studio** (`gemini-3.8-flash`, `gemini-3.5-flash-lite`)
- **Groq** (`openai/gpt-oss-120b`)
- **OpenRouter Free Router** (`openrouter/free`, selecciona modelos gratuitos disponibles; editable desde **Modelos**)

## Archivos (todos en la raíz)
- `index.html`: aplicación completa lista para producción (sin simulaciones).
- `AGENTS.md`: reglamento obligatorio de ingeniería.
- `AGENTS.project.md`: contexto y reglas específicas de CodeGlass Studio.
- `copilot-instructions.md`: instrucciones directas para GitHub Copilot (puedes dejarlo en la raíz o moverlo a `.github/copilot-instructions.md`).
- `.gitignore`: evita subir archivos locales o `.env`.
- `.env.example`: referencia vacía de variables si en el futuro usas backend.

## Experiencia Android

- Navegación inferior persistente optimizada para interacción táctil.
- Chat con historial desplazable y compositor de mensajes anclado sobre la navegación.
- Vistas de modelos, archivos y claves adaptadas a una sola columna móvil.
- Diseño oscuro con superficies translúcidas, jerarquía tipográfica legible y áreas seguras del sistema.

## Cómo usarla en GitHub
1. Descomprime el `.zip` y selecciona todos los archivos (están todos al mismo nivel, sin subcarpetas).
2. Súbelos directo a la raíz de tu repositorio en GitHub.
3. Activa **Settings → Pages → Deploy from branch (`main` / root)** para abrir tu app desde el teléfono.
4. Entra a la pestaña **Claves** dentro de la app, pega tus API keys reales (se guardan solo en tu navegador) y empieza a programar.
