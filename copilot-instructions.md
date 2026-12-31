# Instrucciones para GitHub Copilot

Lee y sigue `AGENTS.md` y `AGENTS.project.md` en la raíz del repositorio antes de editar `index.html`.

## Reglas clave
1. No agregues simulaciones, mocks ni respuestas falsas a `index.html`.
2. Mantén las claves API fuera del código fuente (solo `localStorage` del usuario).
3. Diseña exclusivamente para Android y teléfonos: no agregues layouts, breakpoints ni controles pensados para escritorio.
4. Toda llamada `fetch` debe usar timeout con `AbortController` y manejar errores `429`, red y respuestas vacías.
5. Escapa cualquier texto dinámico antes de insertarlo en el DOM.
6. Mantén los cambios pequeños y explica qué verificaste al terminar.
