# Changelog — Cuentos VIVE

Todos los cambios relevantes de este proyecto se documentan en este archivo.

## [v0.1.0] - MVP Inicial

### Agregado
- **Estructura modular por capas:** separación de tipos (`src/types/story.ts`), contenido declarativo (`src/content/`), estado (`src/state/`), motor de audio (`src/audio/soundEngine.ts`), estilos (`src/styles/`) y componentes (`catalog/`, `reader/`, `stories/`, `parents/`).
- **Seguridad y portafolio:** carpeta `private/` protegida en `.gitignore`, `README.md` documentando el ciclo `CV-01-PLAN` a `CV-07-COMMIT` y `CHANGELOG.md`.
- **Estética cálida Light Mode y Mobile-First:** paleta pergamino (`#fdf9f2`) y tarjetas (`#fffdf9`), áreas táctiles amplias (`min-height: 52px`), respeto a `prefers-reduced-motion` y ausencia total de cronómetros, destellos o puntajes (`RN-01`, `RN-04`, `RNF-01`, `RNF-03`, `RNF-07`).
- **Cartelera (`RF-01`, `RF-09`):** tarjetas de los 3 cuentos con portadas SVG artesanales, etiquetas de edad orientativas no bloqueantes (`RN-03`) y contadores discretos no competitivos.
- **Selector de 3 modos (`RF-02`, `RN-06`):** *Escuchemos el cuento*, *El padre es narrador* y *Lectura con efectos* manteniendo estrictamente la escena y progreso actual al cambiar.
- **CV-CUE-001 (*El sendero de las hojas que cantan*, `RF-05`):** exploración sensorial pictórica en calma con lluvia mermando, charcos, tierra café oscuro, hojas doradas, cambio de cielo, flores al sol y búsqueda tranquila de detalle oculto.
- **CV-CUE-002 (*El puente de madera o la orilla del río*, `RF-04`):** estética de dibujo infantil a color con Victoria, Coni y Nahomi, bifurcación de 2 opciones y retorno al cruce para rejugabilidad.
- **CV-CUE-003 (*La linterna de Tomás y la nube bajita*, `RF-06`):** escena nocturna en crayola con nube bajita en posición aleatoria segura cada vez que se abre o reinicia el cuento, guías gestuales y tarjetas de preguntas a mitad de lectura diferenciadas para el niño/a y el padre/madre.
- **Manualidades opcionales (`RF-07`):** bloque desplegable opcional al final de los cuentos.
- **Rincón de padres (`RF-08`, `RN-02`, `RN-05`):** vista separada del lienzo infantil con presentación personal del autor, cápsulas prácticas de crianza y nota sobre el banco futuro de relatos y tradición oral.
- **Motor de audio suave:** sintetizador Web Audio API sin dependencias externas rotas ni reproducción automática agresiva.
