export type ReadingMode = 'listen' | 'parent-narrator' | 'effects';

export type StorySection =
  | 'Exploración sensorial'
  | 'Elige tu camino'
  | 'Conversamos juntos';

export type StoryTheme = 'painterly-calm' | 'child-drawing' | 'night-crayon';

export type StoryId = 'cv-cue-001' | 'cv-cue-002' | 'cv-cue-003';

export type SoundCueId =
  | 'gentle-chime'
  | 'rain-soft'
  | 'leaves-rustle'
  | 'puddle-drop'
  | 'sun-warmth'
  | 'wood-bridge'
  | 'river-stream'
  | 'dog-happy'
  | 'night-breeze'
  | 'lantern-glow'
  | 'cloud-whisper';

export interface StoryBranchOption {
  id: string;
  label: string;
  targetSceneId: string;
  soundCue: SoundCueId;
}

export interface ConversationPrompt {
  id: string;
  childQuestion: string;
  parentPrompt: string;
}

export interface SensoryHotspot {
  id: string;
  label: string;
  feedback: string;
  soundCue: SoundCueId;
  xPercent: number;
  yPercent: number;
  isHiddenDetail?: boolean;
}

export interface SafeCloudPosition {
  id: string;
  label: string;
  /** Porcentaje horizontal seguro en el lienzo SVG (evita luna, estrellas, nubes altas y estrella fugaz) */
  xPercent: number;
  /** Porcentaje vertical seguro en el lienzo SVG */
  yPercent: number;
  scale: number;
}

export interface StoryScene {
  id: string;
  sceneNumber: number;
  totalScenes: number;
  title: string;
  /** Líneas cortas (2-3 líneas máx.) superpuestas en pantalla completa */
  lines: string[];
  illustrationPath: string;
  illustrationAlt: string;
  ambientSoundCue: SoundCueId;
  nextSceneId?: string;
  previousSceneId?: string;
  /** Bifurcación tranquila de 2 opciones (RF-04) */
  branchOptions?: [StoryBranchOption, StoryBranchOption];
  /** Retorno al cruce para explorar el otro camino (rejugabilidad RF-04) */
  returnToChoiceSceneId?: string;
  /** Interacciones suaves sensoriales (RF-05) */
  sensoryHotspots?: SensoryHotspot[];
  /** Tarjeta breve de conversación a mitad de lectura (RF-06) */
  conversationPrompt?: ConversationPrompt;
  /** Indicación gestual corta (RF-06) */
  gestureCue?: string;
  /** Escena con búsqueda tranquila de la nube bajita aleatoria */
  hasRandomLowCloud?: boolean;
}

export interface OptionalCraft {
  title: string;
  materials: string[];
  steps: string[];
}

export interface Story {
  id: StoryId;
  code: string;
  title: string;
  section: StorySection;
  theme: StoryTheme;
  /** Etiqueta orientativa de edad: nunca bloquea el acceso (RN-03) */
  ageLabel: string;
  /** Sinopsis breve de máximo 2 líneas para la ficha estilo Netflix */
  shortSynopsis: string;
  coverPath: string;
  coverAlt: string;
  initialSceneId: string;
  scenes: StoryScene[];
  safeCloudPositions?: SafeCloudPosition[];
  optionalCraft?: OptionalCraft;
}

export interface ReadingModeMeta {
  id: ReadingMode;
  label: string;
  shortHint: string;
}

export interface ParentsCornerContent {
  title: string;
  authorHeading: string;
  authorRole: string;
  authorBio: string;
  oralBankHeading: string;
  oralBankRule: string;
  oralBankSummary: string;
}

export interface DiscreteStats {
  totalVisits: number;
  storyReads: Record<StoryId, number>;
}
