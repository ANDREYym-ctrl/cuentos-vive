import { useEffect, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import type {
  ReadingMode,
  SafeCloudPosition,
  Story,
  StoryScene,
} from '../../types/story';
import { ChoosePathScene } from '../stories/ChoosePathScene';
import { NightCloudScene } from '../stories/NightCloudScene';
import { SensoryTrailScene } from '../stories/SensoryTrailScene';
import { OptionalCraftBlock } from './OptionalCraftBlock';

interface StoryReaderProps {
  story: Story;
  scene: StoryScene;
  readingMode: ReadingMode;
  visitedSceneIds: string[];
  discoveredHotspotIds: string[];
  activeCloudPosition: SafeCloudPosition | null;
  cloudFound: boolean;
  onGoToScene: (sceneId: string) => void;
  onDiscoverHotspot: (hotspotId: string) => void;
  onFindCloud: () => void;
  onExitToFicha: () => void;
}

export function StoryReader({
  story,
  scene,
  readingMode,
  visitedSceneIds,
  discoveredHotspotIds,
  activeCloudPosition,
  cloudFound,
  onGoToScene,
  onDiscoverHotspot,
  onFindCloud,
  onExitToFicha,
}: StoryReaderProps) {
  const [speakingSceneId, setSpeakingSceneId] = useState<string | null>(null);
  const isSpeaking = speakingSceneId === scene.id;

  useEffect(() => {
    soundEngine.stopNarration();
    return () => {
      soundEngine.stopNarration();
    };
  }, [scene.id, story.id]);

  const handleToggleNarration = () => {
    if (isSpeaking) {
      soundEngine.stopNarration();
      setSpeakingSceneId(null);
      return;
    }
    const textToRead = scene.lines.join(' ');
    setSpeakingSceneId(scene.id);
    soundEngine.speakSceneText(textToRead, () => {
      setSpeakingSceneId(null);
    });
  };

  const handlePlayAmbientEffect = () => {
    soundEngine.playCue(scene.ambientSoundCue);
  };

  const isEndScene = !scene.nextSceneId && !scene.branchOptions;

  return (
    <div
      className={`cv-immersive cv-theme-${story.theme}`}
      role="main"
      aria-label={`${story.title}, escena ${scene.sceneNumber} de ${scene.totalScenes}`}
    >
      {/* Ilustración a pantalla completa */}
      <img
        className="cv-immersive-bg"
        src={scene.illustrationPath}
        alt={scene.illustrationAlt}
      />

      {/* Aviso suave no intrusivo en celular vertical */}
      <div className="cv-rotate-hint" aria-live="polite">
        Gira tu teléfono horizontalmente para disfrutar mejor el cuento
      </div>

      {/* Controles superiores flotantes (sin selector de modos estorbando) */}
      <div className="cv-immersive-top">
        <span className="cv-scene-pill">
          Escena {scene.sceneNumber} / {scene.totalScenes}
        </span>

        <div className="cv-immersive-top-actions">
          {readingMode === 'listen' && (
            <button
              type="button"
              className="cv-float-btn cv-float-btn-accent"
              onClick={handleToggleNarration}
            >
              {isSpeaking ? 'Pausar voz' : 'Escuchar'}
            </button>
          )}

          {readingMode === 'effects' && (
            <button
              type="button"
              className="cv-float-btn cv-float-btn-accent"
              onClick={handlePlayAmbientEffect}
            >
              Sonido
            </button>
          )}

          {isEndScene && story.optionalCraft && (
            <OptionalCraftBlock craft={story.optionalCraft} />
          )}

          <button type="button" className="cv-float-btn" onClick={onExitToFicha}>
            Salir a ficha
          </button>
        </div>
      </div>

      {/* Capa interactiva específica del cuento */}
      {story.id === 'cv-cue-001' && (
        <SensoryTrailScene
          scene={scene}
          readingMode={readingMode}
          discoveredHotspotIds={discoveredHotspotIds}
          onDiscoverHotspot={onDiscoverHotspot}
        />
      )}

      {story.id === 'cv-cue-002' && (
        <ChoosePathScene
          scene={scene}
          readingMode={readingMode}
          visitedSceneIds={visitedSceneIds}
          onSelectBranch={onGoToScene}
          onReturnToChoice={onGoToScene}
        />
      )}

      {story.id === 'cv-cue-003' && (
        <NightCloudScene
          scene={scene}
          readingMode={readingMode}
          cloudPosition={activeCloudPosition}
          cloudFound={cloudFound}
          onFindCloud={onFindCloud}
        />
      )}

      {/* Caja de lectura superpuesta y navegación flotante inferior */}
      <div className="cv-immersive-bottom">
        <button
          type="button"
          className="cv-float-btn cv-nav-btn"
          disabled={!scene.previousSceneId}
          onClick={() => scene.previousSceneId && onGoToScene(scene.previousSceneId)}
        >
          Anterior
        </button>

        <div className="cv-reading-caption">
          {scene.lines.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>

        {scene.nextSceneId ? (
          <button
            type="button"
            className="cv-float-btn cv-float-btn-accent cv-nav-btn"
            onClick={() => onGoToScene(scene.nextSceneId!)}
          >
            Siguiente
          </button>
        ) : isEndScene ? (
          <button
            type="button"
            className="cv-float-btn cv-float-btn-accent cv-nav-btn"
            onClick={onExitToFicha}
          >
            Salir a ficha
          </button>
        ) : (
          <div className="cv-nav-spacer" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
