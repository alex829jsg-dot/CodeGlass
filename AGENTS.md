# AGENTS.md — Reglamento de ingeniería

Aplica a todo proyecto. Las reglas específicas del proyecto van en `AGENTS.project.md`, que tiene prioridad sobre este archivo.

## Principios
1. Correcto antes que rápido. Un cambio pequeño y verificado vale más que uno grande y a medias.
2. El compilador y los tests deciden si terminaste. No tu criterio.
3. Si no puedes verificar algo, dilo explícitamente.
4. Prefiere borrar a añadir. Prefiere explícito a mágico.
5. Nunca rompas lo que funciona para añadir lo que falta.

## Puerta de verificación (obligatoria antes de decir "listo")
- `typecheck` sin errores. Cero `any`, cero `as` innecesarios, cero `@ts-ignore` sin comentario que lo justifique.
- `lint` sin warnings nuevos.
- `test` verde. Si tocaste lógica, el test nuevo va en el mismo commit.
- `build` compila.
- Si algo de esto falla, no cambias de tarea hasta arreglarlo.
- Al terminar, reporta: qué hiciste, qué verificaste, qué quedó pendiente. Sin adornos.

## Prohibido suponer
- Antes de usar una librería: lee su versión exacta en el manifiesto y su `.d.ts`, README o código en `node_modules`/`vendor`. Nada de memoria.
- Si la firma, el endpoint o el nombre de un campo no está en el repo ni en la doc, pregúntalo. No inventes.
- No inventes archivos, rutas, variables de entorno ni scripts que no existan. Compruébalos antes de referenciarlos.
- Si una librería no está instalada, dilo antes de importarla.
- Distingue siempre: "verificado", "leído en la doc", "supuesto".

## Arquitectura
- Capas separadas: dominio, adaptadores, aplicación y entrega.
- Máximo 300 líneas por archivo (en refactor modular). Máximo 3 niveles de anidación.
- Nombres en inglés; comentarios y docs en español.
- Un archivo, una responsabilidad.

## Errores y seguridad
- Todo error externo se captura con contexto. Prohibido `catch` vacío.
- Toda llamada de red lleva timeout explícito (`AbortController`).
- Secretos solo en `localStorage` del usuario o `.env`, nunca hardcoded en el repositorio.
- Escapa salida HTML según contexto para evitar XSS.

## Prohibiciones absolutas
- Datos simulados o falsos en producción.
- Credenciales o tokens en commits.
- Declarar terminado sin verificar.
