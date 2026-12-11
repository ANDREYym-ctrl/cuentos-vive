import type { Story, StoryId } from '../../types/story';

interface StoryCardProps {
  story: Story;
  onSelectStory: (storyId: StoryId) => void;
}

export function StoryCard({ story, onSelectStory }: StoryCardProps) {
  return (
    <button
      type="button"
      className="cv-poster-card"
      onClick={() => onSelectStory(story.id)}
      aria-label={`Abrir ficha de ${story.title}`}
    >
      <div className="cv-poster-media">
        <img src={story.coverPath} alt={story.coverAlt} loading="lazy" />
      </div>

      <div className="cv-poster-info">
        <div className="cv-badges-row">
          <span className="cv-badge cv-badge-section">{story.section}</span>
          <span className="cv-badge cv-badge-age">{story.ageLabel}</span>
        </div>
        <h2>{story.title}</h2>
      </div>
    </button>
  );
}
