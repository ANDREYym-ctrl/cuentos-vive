import { READING_MODES } from '../../content/stories/mvpStories';
import type { ReadingMode, Story } from '../../types/story';

interface StoryPreviewModalProps {
  story: Story;
  selectedMode: ReadingMode;
  hasStarted: boolean;
  onSelectMode: (mode: ReadingMode) => void;
  onStartStory: () => void;
  onRestartStory: () => void;
  onClose: () => void;
}

export function StoryPreviewModal({
  story,
  selectedMode,
  hasStarted,
  onSelectMode,
  onStartStory,
  onRestartStory,
  onClose,
}: StoryPreviewModalProps) {
  return (
    <div
      className="cv-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div className="cv-modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="cv-modal-hero">
          <img src={story.coverPath} alt={story.coverAlt} />
          <button
            type="button"
            className="cv-modal-close"
            onClick={onClose}
            aria-label="Cerrar ficha del cuento"
          >
            ✕
          </button>
        </div>

        <div className="cv-modal-body">
          <div className="cv-badges-row">
            <span className="cv-badge cv-badge-section">{story.section}</span>
            <span className="cv-badge cv-badge-age">{story.ageLabel}</span>
          </div>

          <h2 id="cv-modal-title" className="cv-modal-title">
            {story.title}
          </h2>
          <p className="cv-modal-synopsis">{story.shortSynopsis}</p>

          <div className="cv-modal-modes" role="group" aria-label="Elegir modo de lectura">
            {READING_MODES.map((mode) => {
              const isActive = mode.id === selectedMode;
              return (
                <button
                  key={mode.id}
                  type="button"
                  className="cv-mode-pill"
                  aria-pressed={isActive}
                  onClick={() => onSelectMode(mode.id)}
                >
                  <strong>{mode.label}</strong>
                  <span>{mode.shortHint}</span>
                </button>
              );
            })}
          </div>

          <div className="cv-modal-actions">
            <button type="button" className="cv-btn cv-btn-primary" onClick={onStartStory}>
              {hasStarted ? 'Continuar cuento' : 'Comenzar cuento'}
            </button>

            {hasStarted && (
              <button type="button" className="cv-btn" onClick={onRestartStory}>
                Reiniciar desde escena 1
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
