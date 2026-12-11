import { PARENTS_CORNER_CONTENT } from '../../content/parentsCorner';

interface ParentsCornerProps {
  onBackToCatalog: () => void;
}

export function ParentsCorner({ onBackToCatalog }: ParentsCornerProps) {
  const {
    title,
    authorHeading,
    authorRole,
    authorBio,
    oralBankHeading,
    oralBankRule,
    oralBankSummary,
  } = PARENTS_CORNER_CONTENT;

  return (
    <section className="cv-parents-view" aria-label="Rincón de padres">
      <div className="cv-parents-header">
        <h1>{title}</h1>
        <button type="button" className="cv-btn" onClick={onBackToCatalog}>
          Volver a cartelera
        </button>
      </div>

      <article className="cv-parents-card">
        <span className="cv-badge cv-badge-section">{authorRole}</span>
        <h2>{authorHeading}</h2>
        <p>{authorBio}</p>
      </article>

      <article className="cv-parents-card">
        <span className="cv-badge cv-badge-age">{oralBankRule}</span>
        <h2>{oralBankHeading}</h2>
        <p>{oralBankSummary}</p>
      </article>
    </section>
  );
}
