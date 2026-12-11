import { useCallback, useEffect, useMemo, useState } from 'react';
import { MVP_STORIES } from '../content/stories/mvpStories';
import type { DiscreteStats, StoryId } from '../types/story';

const STORAGE_KEY = 'cuentos-vive:discrete-stats:v1';

const DEFAULT_STATS: DiscreteStats = {
  totalVisits: 1,
  storyReads: {
    'cv-cue-001': 0,
    'cv-cue-002': 0,
    'cv-cue-003': 0,
  },
};

function readInitialStats(): DiscreteStats {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_STATS;
    }
    const parsed = JSON.parse(raw) as Partial<DiscreteStats>;
    return {
      totalVisits: typeof parsed.totalVisits === 'number' ? parsed.totalVisits + 1 : 1,
      storyReads: {
        'cv-cue-001': parsed.storyReads?.['cv-cue-001'] ?? 0,
        'cv-cue-002': parsed.storyReads?.['cv-cue-002'] ?? 0,
        'cv-cue-003': parsed.storyReads?.['cv-cue-003'] ?? 0,
      },
    };
  } catch {
    return DEFAULT_STATS;
  }
}

export function useDiscreteStats() {
  const [stats, setStats] = useState<DiscreteStats>(() => readInitialStats());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Silencioso si el navegador restringe almacenamiento local
    }
  }, [stats]);

  const recordStoryOpen = useCallback((storyId: StoryId) => {
    setStats((prev) => ({
      ...prev,
      storyReads: {
        ...prev.storyReads,
        [storyId]: (prev.storyReads[storyId] ?? 0) + 1,
      },
    }));
  }, []);

  const mostReadStoryTitle = useMemo(() => {
    let bestId: StoryId | null = null;
    let bestCount = 0;

    for (const story of MVP_STORIES) {
      const count = stats.storyReads[story.id] ?? 0;
      if (count > bestCount) {
        bestCount = count;
        bestId = story.id;
      }
    }

    if (!bestId || bestCount === 0) {
      return 'Aún descubriendo favoritos en casa';
    }

    const found = MVP_STORIES.find((story) => story.id === bestId);
    return found ? found.title : 'Aún descubriendo favoritos en casa';
  }, [stats.storyReads]);

  return {
    totalVisits: stats.totalVisits,
    storyReads: stats.storyReads,
    mostReadStoryTitle,
    recordStoryOpen,
  };
}
