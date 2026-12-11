# Cuentos VIVE — MVP v0.1.0

**Cuentos VIVE** es una aplicación web de cuentos interactivos en calma diseñada para leer en familia (proyecto de portafolio **ADSO — Análisis y Desarrollo de Software**). Nació de leer cuentos en casa con mi hija para acercar la lectura compartida y despertar su imaginación sin ruido, prisa ni sobreestimulación.

---

## Ciclo de Ingeniería (CV-01-PLAN a CV-07-COMMIT)

Este proyecto se gestiona con un flujo disciplinado de ingeniería de software:

1. **CV-01-PLAN:** Definición del alcance del MVP, requerimientos funcionales (`RF-01` a `RF-09`), no funcionales (`RNF-01`, `RNF-03`, `RNF-07`) y reglas de negocio de calma (`RN-01` a `RN-06`).
2. **CV-02-DESIGN:** Estética cálida Light Mode (`#fdf9f2` pergamino suave, `#fffdf9` tarjetas), diseño Mobile-First, áreas táctiles amplias (`min-height: 52px`) e ilustraciones SVG artesanales diferenciadas por cuento.
3. **CV-03-ARCH:** Arquitectura modular por capas desacoplando contratos TypeScript (`src/types/`), contenido declarativo (`src/content/`), estado (`src/state/`), motor de audio (`src/audio/`) y vistas (`src/components/`).
4. **CV-04-BUILD:** Implementación limpia del catálogo, selector de 3 modos sin pérdida de progreso, los 3 cuentos interactivos del MVP, manualidades opcionales y Rincón de padres separado.
5. **CV-05-VERIFY:** Validación estricta de tipos con `tsc -b`, empaquetado de producción con Vite (`npm run build`) y verificación de reglas de calma.
6. **CV-06-DOCS:** Documentación clara en `README.md` y registro de hitos en `CHANGELOG.md`.
7. **CV-07-COMMIT:** Versionado limpio manteniendo `private/` fuera del repositorio mediante `.gitignore`.

---

## Stack Tecnológico

- **React 19** + **TypeScript** (`verbatimModuleSyntax`, tipado estricto)
- **Vite** (entorno rápido de desarrollo y build de producción)
- **CSS modular con tokens y temas** (`src/styles/tokens.css`, `src/styles/themes.css`)
- **Web Audio API** (sintetizador suave de efectos y cadencias sin archivos externos rotos) + soporte opcional de voz guiada bajo demanda

---

## Arquitectura del Proyecto

```text
cuentos-vive/
├── private/                      # Borradores internos (excluido en .gitignore)
├── public/assets/
│   ├── cv-cue-001/               # Ilustraciones SVG pictóricas en calma
│   ├── cv-cue-002/               # Ilustraciones SVG dibujo infantil a color
│   └── cv-cue-003/               # Ilustraciones SVG nocturnas en crayola
├── src/
│   ├── audio/soundEngine.ts      # Sintetizador suave Web Audio API (bajo volumen)
│   ├── components/
│   │   ├── catalog/              # Cartelera, tarjetas y estadísticas discretas
│   │   ├── parents/              # Rincón de padres separado del lienzo infantil
│   │   ├── reader/               # Lector, selector de 3 modos, navegación y manualidades
│   │   └── stories/              # Escenas interactivas específicas por cuento
│   ├── content/
│   │   ├── stories/mvpStories.ts # Datos declarativos desacoplados de los 3 cuentos
│   │   └── parentsCorner.ts      # Perfil del autor, cápsulas y banco futuro (RN-05)
│   ├── state/
│   │   ├── useReadingSession.ts  # Sesión de lectura, progreso y nube bajita aleatoria
│   │   └── useDiscreteStats.ts   # Contadores discretos no competitivos en localStorage
│   ├── styles/
│   │   ├── tokens.css            # Paleta cálida, tipografía y espaciado táctil
│   │   └── themes.css            # Acentos visuales suaves por cuento
│   └── types/story.ts            # Contratos TypeScript del dominio
├── CHANGELOG.md
└── README.md
```

---

## Reglas de Calma y Experiencia Familiar

- **RN-01 / RN-04:** Cero destellos rápidos, cero cronómetros o cuentas regresivas, cero puntajes, rachas o rankings competitivos.
- **RN-02:** Separación estricta entre el lienzo infantil y el **Rincón de padres**, accesible mediante un botón claro y apartado en el encabezado.
- **RN-03:** Etiquetas de edad orientativas que **nunca bloquean** el acceso a ningún cuento.
- **RN-05:** Contenido declarativo preparado para crecer hacia un banco futuro de relatos y tradición oral.
- **RN-06 / RF-02:** Selector de 3 modos (*Escuchemos el cuento*, *El padre es narrador*, *Lectura con efectos*) que conserva estrictamente la escena actual y el progreso al cambiar en cualquier momento.
- **RNF-01 / RNF-03 / RNF-07:** Mobile-First adaptable a celular, tableta y escritorio, con botones amplios (`min-height: 52px`) y bien separados.

---

## Los 3 Cuentos del MVP

1. **CV-CUE-001 — *El sendero de las hojas que cantan*** (*Exploración sensorial*, `RF-05`)  
   Estética pictórica suavizada inspirada en Monet/Van Gogh en calma. Permite explorar lluvia mermando, charcos, tierra café oscuro, hojas doradas, cielo abriéndose y flores al sol, además de buscar con calma un caracolito escondido sin temporizador.
2. **CV-CUE-002 — *El puente de madera o la orilla del río*** (*Elige tu camino*, `RF-04`)  
   Estética de dibujo infantil a todo color protagonizada por **Victoria**, **Coni** (mini schnauzer gris claro con bigotes, ágil adelante) y **Nahomi** (pitbull Staffordshire terrier café con manchas y botines blancos, cuidando y olfateando cerca). Incluye bifurcación tranquila de 2 opciones y retorno al cruce para explorar el otro camino.
3. **CV-CUE-003 — *La linterna de Tomás y la nube bajita*** (*Conversamos juntos*, `RF-06`)  
   Estética nocturna con textura de crayolas. La nube bajita cambia a una **posición aleatoria segura** (sin tapar luna, estrellas, nubes altas ni la estrella fugaz) cada vez que se abre o reinicia el cuento; incluye indicaciones gestuales y tarjetas de conversación diferenciadas para el niño/a y el adulto.

---

## Ejecución Local

```bash
npm install
npm run dev
```

Compilación de producción y verificación de tipos:

```bash
npm run build
npm run preview
```

---

## Hoja de Ruta Futura

- **v0.2.0:** Ampliación de ilustraciones editoriales de alta resolución y narraciones grabadas cálidas opcionales.
- **v0.3.0:** Banco comunitario y familiar de relatos cortos y tradición oral (`RN-05`) con carga declarativa.
- **v0.4.0:** Modo lectura sin conexión (PWA) y soporte de impresión para manualidades opcionales.
