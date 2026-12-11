import { useState } from 'react';
import { soundEngine } from './audio/soundEngine';
import { StoryCatalog } from './components/catalog/StoryCatalog';
import { StoryPreviewModal } from './components/catalog/StoryPreviewModal';
import { ParentsCorner } from './components/parents/ParentsCorner';
import { StoryReader } from './components/reader/StoryReader';
import { getStoryById, MVP_STORIES } from './content/stories/mvpStories';
import { useDiscreteStats } from './state/useDiscreteStats';
import { useReadingSession } from './state/useReadingSession';
import type { StoryId } from './types/story';

type ActiveView = 'catalog' | 'reader' | 'parents';

async function enterImmersiveFullscreen(): Promise<void> {
  try {
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    }
  } catch {
    // Fallback limpio a viewport completo 100dvh x 100vw
  }

  try {
    const orientation = screen.orientation as ScreenOrientation & {
      lock?: (orientation: string) => Promise<void>;
    };
    if (orientation?.lock) {
      await orientation.lock('landscape');
    }
  } catch {
    // No todos los navegadores permiten bloquear orientación
  }
}

async function exitImmersiveFullscreen(): Promise<void> {
  try {
    if (document.fullscreenElement && document.exitFullscreen) {
      await document.exitFullscreen();
    }
  } catch {
    // Ignorar si ya salió de pantalla completa
  }

  try {
    const orientation = screen.orientation as ScreenOrientation & {
      unlock?: () => void;
    };
    orientation?.unlock?.();
  } catch {
    // Ignorar si no estaba bloqueada
  }
}

export function App() {
  const [activeView, setActiveView] = useState<ActiveView>('catalog');
  const [previewStoryId, setPreviewStoryId] = useState<StoryId | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const session = useReadingSession();
  const stats = useDiscreteStats();

  const previewStory = previewStoryId ? getStoryById(previewStoryId) ?? null : null;

  const handleOpenPreview = (storyId: StoryId) => {
    setPreviewStoryId(storyId);
  };

  const handleClosePreview = () => {
    setPreviewStoryId(null);
  };

  const handleStartFromPreview = () => {
    if (!previewStoryId) return;
    soundEngine.stopNarration();
    stats.recordStoryOpen(previewStoryId);
    session.startOrResumeStory(previewStoryId, session.readingMode);
    setActiveView('reader');
    void enterImmersiveFullscreen();
  };

  const handleRestartFromPreview = () => {
    if (!previewStoryId) return;
    soundEngine.stopNarration();
    stats.recordStoryOpen(previewStoryId);
    session.restartStoryFromSceneOne(previewStoryId, session.readingMode);
    setActiveView('reader');
    void enterImmersiveFullscreen();
  };

  const handleExitReaderToPreview = () => {
    soundEngine.stopNarration();
    void exitImmersiveFullscreen();
    if (session.activeStory) {
      setPreviewStoryId(session.activeStory.id);
    }
    setActiveView('catalog');
  };

  const handleToggleParentsCorner = () => {
    soundEngine.stopNarration();
    setPreviewStoryId(null);
    setActiveView((prev) => (prev === 'parents' ? 'catalog' : 'parents'));
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
  };

  if (activeView === 'reader' && session.activeStory && session.currentScene) {
    return (
      <StoryReader
        story={session.activeStory}
        scene={session.currentScene}
        readingMode={session.readingMode}
        visitedSceneIds={session.visitedSceneIds}
        discoveredHotspotIds={session.discoveredHotspotIds}
        activeCloudPosition={session.activeCloudPosition}
        cloudFound={session.cloudFound}
        onGoToScene={session.goToScene}
        onDiscoverHotspot={session.markHotspotDiscovered}
        onFindCloud={session.markCloudFound}
        onExitToFicha={handleExitReaderToPreview}
      />
    );
  }

  return (
    <div className="cv-app">
      <header className="cv-header">
        <div className="cv-header-inner">
          <button
            type="button"
            className="cv-brand-btn"
            onClick={() => {
              setPreviewStoryId(null);
              setActiveView('catalog');
            }}
            aria-label="Inicio de Cuentos VIVE"
          >
            <span className="cv-brand-mark" aria-hidden="true">
              CV
            </span>
            <span className="cv-brand-title">Cuentos VIVE</span>
          </button>

          <div className="cv-header-actions">
            <button
              type="button"
              className="cv-btn"
              onClick={handleToggleMute}
              aria-pressed={isMuted}
            >
              {isMuted ? 'Silencio' : 'Sonido suave'}
            </button>

            <button
              type="button"
              className="cv-btn cv-btn-parents"
              onClick={handleToggleParentsCorner}
              aria-pressed={activeView === 'parents'}
            >
              {activeView === 'parents' ? 'Volver a cuentos' : 'Rincón de padres'}
            </button>
          </div>
        </div>
      </header>

      <main className="cv-main">
        {activeView === 'parents' ? (
          <ParentsCorner onBackToCatalog={() => setActiveView('catalog')} />
        ) : (
          <StoryCatalog
            stories={MVP_STORIES}
            totalVisits={stats.totalVisits}
            mostReadStoryTitle={stats.mostReadStoryTitle}
            onSelectStory={handleOpenPreview}
          />
        )}
      </main>

      {previewStory && (
        <StoryPreviewModal
          story={previewStory}
          selectedMode={session.readingMode}
          hasStarted={session.hasProgressForStory(previewStory.id)}
          onSelectMode={session.setReadingMode}
          onStartStory={handleStartFromPreview}
          onRestartStory={handleRestartFromPreview}
          onClose={handleClosePreview}
        />
      )}
    </div>
  );
}

export default App;
