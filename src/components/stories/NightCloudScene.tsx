import { useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import type { ReadingMode, SafeCloudPosition, StoryScene } from '../../types/story';

interface NightCloudSceneProps {
  scene: StoryScene;
  readingMode: ReadingMode;
  cloudPosition: SafeCloudPosition | null;
  cloudFound: boolean;
  onFindCloud: () => void;
}

export function NightCloudScene({
  scene,
  readingMode,
  cloudPosition,
  cloudFound,
  onFindCloud,
}: NightCloudSceneProps) {
  const [hiddenPromptSceneId, setHiddenPromptSceneId] = useState<string | null>(null);
  const isPromptVisible = Boolean(scene.conversationPrompt) && hiddenPromptSceneId !== scene.id;

  const handleTouchCloud = () => {
    onFindCloud();
    if (readingMode !== 'parent-narrator') {
      soundEngine.playCue('cloud-whisper');
    }
  };

  return (
    <>
      {scene.hasRandomLowCloud && cloudPosition && (
        <button
          type="button"
          className={`cv-low-cloud-btn${cloudFound ? ' is-found' : ''}`}
          style={{
            left: `${cloudPosition.xPercent}%`,
            top: `${cloudPosition.yPercent}%`,
            transform: `translate(-50%, -50%) scale(${cloudPosition.scale})`,
          }}
          onClick={handleTouchCloud}
          aria-label={`Saludar a la nube bajita ${cloudPosition.label}`}
        >
          <svg viewBox="0 0 120 72" width="116" height="70" aria-hidden="true">
            <ellipse
              cx="60"
              cy="42"
              rx="48"
              ry="20"
              fill="#f3efe4"
              stroke="#cfc7b8"
              strokeWidth="2.5"
              strokeDasharray="6 2"
            />
            <circle cx="38" cy="28" r="19" fill="#f3efe4" />
            <circle cx="64" cy="24" r="23" fill="#f3efe4" />
            <circle cx="88" cy="34" r="16" fill="#f3efe4" />
            <circle cx="50" cy="40" r="2.6" fill="#3b4968" />
            <circle cx="70" cy="40" r="2.6" fill="#3b4968" />
            <path
              d="M54 47 Q60 52 66 47"
              fill="none"
              stroke="#3b4968"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}

      {scene.hasRandomLowCloud && cloudFound && cloudPosition && (
        <div className="cv-stage-toast" role="status" aria-live="polite">
          ¡Saludaron a la nube bajita {cloudPosition.label}!
        </div>
      )}

      {(scene.gestureCue || scene.conversationPrompt) && (
        <div className="cv-stage-night-actions">
          {scene.gestureCue && <span className="cv-gesture-pill">{scene.gestureCue}</span>}

          {scene.conversationPrompt && (
            <button
              type="button"
              className="cv-float-btn"
              onClick={() => setHiddenPromptSceneId(isPromptVisible ? scene.id : null)}
            >
              {isPromptVisible ? 'Ocultar tarjetas' : 'Ver preguntas'}
            </button>
          )}
        </div>
      )}

      {scene.conversationPrompt && isPromptVisible && (
        <div className="cv-stage-convo-overlay" role="region" aria-label="Tarjetas de conversación">
          <div className="cv-convo-mini cv-convo-mini-child">
            <span>Para el niño o niña</span>
            <p>{scene.conversationPrompt.childQuestion}</p>
          </div>
          <div className="cv-convo-mini cv-convo-mini-parent">
            <span>Para mamá o papá</span>
            <p>{scene.conversationPrompt.parentPrompt}</p>
          </div>
        </div>
      )}
    </>
  );
}
