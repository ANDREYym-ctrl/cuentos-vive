import { useCallback, useMemo, useState } from 'react';
import { getStoryById } from '../content/stories/mvpStories';
import type {
  ReadingMode,
  SafeCloudPosition,
  Story,
  StoryId,
  StoryScene,
} from '../types/story';

function pickRandomSafeCloudPosition(
  story: Story,
  previousPositionId?: string,
): SafeCloudPosition | null {
  const positions = story.safeCloudPositions;
  if (!positions || positions.length === 0) {
    return null;
  }
  if (positions.length === 1) {
    return positions[0];
  }
  const candidates = previousPositionId
    ? positions.filter((pos) => pos.id !== previousPositionId)
    : positions;
  const pool = candidates.length > 0 ? candidates : positions;
  const index = Math.floor(Math.random() * pool.length);
  return pool[index];
}

export interface ReadingSessionState {
  activeStory: Story | null;
  currentScene: StoryScene | null;
  readingMode: ReadingMode;
  visitedSceneIds: string[];
  discoveredHotspotIds: string[];
  activeCloudPosition: SafeCloudPosition | null;
  cloudFound: boolean;
  hasProgressForStory: (storyId: StoryId) => boolean;
  startOrResumeStory: (storyId: StoryId, mode: ReadingMode) => void;
  restartStoryFromSceneOne: (storyId: StoryId, mode: ReadingMode) => void;
  setReadingMode: (mode: ReadingMode) => void;
  goToScene: (sceneId: string) => void;
  markHotspotDiscovered: (hotspotId: string) => void;
  markCloudFound: () => void;
}

export function useReadingSession(): ReadingSessionState {
  const [activeStoryId, setActiveStoryId] = useState<StoryId | null>(null);
  const [readingMode, setReadingModeState] = useState<ReadingMode>('parent-narrator');
  const [savedSceneByStory, setSavedSceneByStory] = useState<Partial<Record<StoryId, string>>>({});
  const [visitedByStory, setVisitedByStory] = useState<Partial<Record<StoryId, string[]>>>({});
  const [discoveredByStory, setDiscoveredByStory] = useState<Partial<Record<StoryId, string[]>>>({});
  const [activeCloudPosition, setActiveCloudPosition] = useState<SafeCloudPosition | null>(null);
  const [cloudFound, setCloudFound] = useState<boolean>(false);

  const activeStory = useMemo<Story | null>(() => {
    if (!activeStoryId) return null;
    return getStoryById(activeStoryId) ?? null;
  }, [activeStoryId]);

  const currentScene = useMemo<StoryScene | null>(() => {
    if (!activeStory) return null;
    const savedId = savedSceneByStory[activeStory.id] ?? activeStory.initialSceneId;
    return (
      activeStory.scenes.find((scene) => scene.id === savedId) ??
      activeStory.scenes[0] ??
      null
    );
  }, [activeStory, savedSceneByStory]);

  const visitedSceneIds = useMemo(
    () => (activeStoryId ? visitedByStory[activeStoryId] ?? [] : []),
    [activeStoryId, visitedByStory],
  );

  const discoveredHotspotIds = useMemo(
    () => (activeStoryId ? discoveredByStory[activeStoryId] ?? [] : []),
    [activeStoryId, discoveredByStory],
  );

  const hasProgressForStory = useCallback(
    (storyId: StoryId) => {
      const story = getStoryById(storyId);
      if (!story) return false;
      const saved = savedSceneByStory[storyId];
      return Boolean(saved && saved !== story.initialSceneId);
    },
    [savedSceneByStory],
  );

  const startOrResumeStory = useCallback(
    (storyId: StoryId, mode: ReadingMode) => {
      const story = getStoryById(storyId);
      if (!story) return;

      setReadingModeState(mode);
      setActiveStoryId(story.id);

      const existingScene = savedSceneByStory[story.id];
      if (!existingScene) {
        setSavedSceneByStory((prev) => ({ ...prev, [story.id]: story.initialSceneId }));
        setVisitedByStory((prev) => ({ ...prev, [story.id]: [story.initialSceneId] }));
        setDiscoveredByStory((prev) => ({ ...prev, [story.id]: [] }));
        if (story.safeCloudPositions) {
          setCloudFound(false);
          setActiveCloudPosition((prev) => pickRandomSafeCloudPosition(story, prev?.id));
        }
      } else if (story.safeCloudPositions && !activeCloudPosition) {
        setActiveCloudPosition(pickRandomSafeCloudPosition(story));
      }
    },
    [activeCloudPosition, savedSceneByStory],
  );

  const restartStoryFromSceneOne = useCallback((storyId: StoryId, mode: ReadingMode) => {
    const story = getStoryById(storyId);
    if (!story) return;

    setReadingModeState(mode);
    setActiveStoryId(story.id);
    setSavedSceneByStory((prev) => ({ ...prev, [story.id]: story.initialSceneId }));
    setVisitedByStory((prev) => ({ ...prev, [story.id]: [story.initialSceneId] }));
    setDiscoveredByStory((prev) => ({ ...prev, [story.id]: [] }));

    if (story.safeCloudPositions) {
      setCloudFound(false);
      setActiveCloudPosition((prev) => pickRandomSafeCloudPosition(story, prev?.id));
    }
  }, []);

  const setReadingMode = useCallback((mode: ReadingMode) => {
    setReadingModeState(mode);
  }, []);

  const goToScene = useCallback(
    (sceneId: string) => {
      if (!activeStoryId) return;
      setSavedSceneByStory((prev) => ({ ...prev, [activeStoryId]: sceneId }));
      setVisitedByStory((prev) => {
        const list = prev[activeStoryId] ?? [];
        if (list.includes(sceneId)) return prev;
        return { ...prev, [activeStoryId]: [...list, sceneId] };
      });
    },
    [activeStoryId],
  );

  const markHotspotDiscovered = useCallback(
    (hotspotId: string) => {
      if (!activeStoryId) return;
      setDiscoveredByStory((prev) => {
        const list = prev[activeStoryId] ?? [];
        if (list.includes(hotspotId)) return prev;
        return { ...prev, [activeStoryId]: [...list, hotspotId] };
      });
    },
    [activeStoryId],
  );

  const markCloudFound = useCallback(() => {
    setCloudFound(true);
  }, []);

  return {
    activeStory,
    currentScene,
    readingMode,
    visitedSceneIds,
    discoveredHotspotIds,
    activeCloudPosition,
    cloudFound,
    hasProgressForStory,
    startOrResumeStory,
    restartStoryFromSceneOne,
    setReadingMode,
    goToScene,
    markHotspotDiscovered,
    markCloudFound,
  };
}
