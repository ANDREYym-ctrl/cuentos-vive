import { useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import type { ReadingMode, SensoryHotspot, StoryScene } from '../../types/story';

interface SensoryTrailSceneProps {
  scene: StoryScene;
  readingMode: ReadingMode;
  discoveredHotspotIds: string[];
  onDiscoverHotspot: (hotspotId: string) => void;
}

export function SensoryTrailScene({
  scene,
  readingMode,
  discoveredHotspotIds,
  onDiscoverHotspot,
}: SensoryTrailSceneProps) {
  const [feedbackState, setFeedbackState] = useState<{
    sceneId: string;
    message: string;
  } | null>(null);

  const activeFeedback =
    feedbackState && feedbackState.sceneId === scene.id ? feedbackState.message : null;

  const handleTouchHotspot = (hotspot: SensoryHotspot) => {
    onDiscoverHotspot(hotspot.id);
    setFeedbackState({ sceneId: scene.id, message: hotspot.feedback });
    if (readingMode !== 'parent-narrator') {
      soundEngine.playCue(hotspot.soundCue);
    }
  };

  const hotspots = scene.sensoryHotspots ?? [];

  return (
    <>
      {hotspots.map((hotspot) => {
        const isDiscovered = discoveredHotspotIds.includes(hotspot.id);
        return (
          <button
            key={hotspot.id}
            type="button"
            className={`cv-hotspot-btn${isDiscovered ? ' is-discovered' : ''}${
              hotspot.isHiddenDetail ? ' is-hidden-detail' : ''
            }`}
            style={{ left: `${hotspot.xPercent}%`, top: `${hotspot.yPercent}%` }}
            onClick={() => handleTouchHotspot(hotspot)}
            aria-label={hotspot.label}
          >
            {hotspot.isHiddenDetail
              ? isDiscovered
                ? 'Caracolito'
                : '¿Qué hay aquí?'
              : isDiscovered
                ? `✓ ${hotspot.label}`
                : hotspot.label}
          </button>
        );
      })}

      {activeFeedback && (
        <div className="cv-stage-toast" role="status" aria-live="polite">
          {activeFeedback}
        </div>
      )}
    </>
  );
}
