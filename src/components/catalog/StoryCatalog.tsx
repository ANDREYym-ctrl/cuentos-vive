import type { Story, StoryId } from '../../types/story';
import { DiscreteStatsBar } from './DiscreteStatsBar';
import { StoryCard } from './StoryCard';

interface StoryCatalogProps {
  stories: Story[];
  totalVisits: number;
  mostReadStoryTitle: string;
  onSelectStory: (storyId: StoryId) => void;
}

export function StoryCatalog({
  stories,
  totalVisits,
  mostReadStoryTitle,
  onSelectStory,
}: StoryCatalogProps) {
  return (
    <section className="cv-catalog-section" aria-label="Cartelera de cuentos">
      <div className="cv-catalog-grid">
        {stories.map((story) => (
          <StoryCard key={story.id} story={story} onSelectStory={onSelectStory} />
        ))}
      </div>

      <DiscreteStatsBar
        totalVisits={totalVisits}
        mostReadStoryTitle={mostReadStoryTitle}
      />
    </section>
  );
}
