import { soundEngine } from '../../audio/soundEngine';
import type { ReadingMode, StoryBranchOption, StoryScene } from '../../types/story';

interface ChoosePathSceneProps {
  scene: StoryScene;
  readingMode: ReadingMode;
  visitedSceneIds: string[];
  onSelectBranch: (sceneId: string) => void;
  onReturnToChoice: (sceneId: string) => void;
}

export function ChoosePathScene({
  scene,
  readingMode,
  visitedSceneIds,
  onSelectBranch,
  onReturnToChoice,
}: ChoosePathSceneProps) {
  const handleChoose = (option: StoryBranchOption) => {
    if (readingMode !== 'parent-narrator') {
      soundEngine.playCue(option.soundCue);
    }
    onSelectBranch(option.targetSceneId);
  };

  return (
    <>
      {scene.branchOptions && (
        <div className="cv-stage-branch-overlay" role="group" aria-label="Elegir camino">
          {scene.branchOptions.map((option) => {
            const explored = visitedSceneIds.includes(option.targetSceneId);
            return (
              <button
                key={option.id}
                type="button"
                className="cv-stage-branch-btn"
                onClick={() => handleChoose(option)}
              >
                {option.label}
                {explored ? ' · ya explorado' : ''}
              </button>
            );
          })}
        </div>
      )}

      {scene.returnToChoiceSceneId && (
        <div className="cv-stage-return-wrap">
          <button
            type="button"
            className="cv-float-btn"
            onClick={() => onReturnToChoice(scene.returnToChoiceSceneId!)}
          >
            Volver al cruce y probar otro camino
          </button>
        </div>
      )}
    </>
  );
}
