interface DiscreteStatsBarProps {
  totalVisits: number;
  mostReadStoryTitle: string;
}

export function DiscreteStatsBar({
  totalVisits,
  mostReadStoryTitle,
}: DiscreteStatsBarProps) {
  return (
    <div className="cv-stats-bar" aria-label="Resumen discreto de lectura">
      <span className="cv-stats-item">
        Visitas a la biblioteca: <strong>{totalVisits}</strong>
      </span>
      <span className="cv-stats-item">
        Cuento más acompañado: <strong>{mostReadStoryTitle}</strong>
      </span>
    </div>
  );
}
