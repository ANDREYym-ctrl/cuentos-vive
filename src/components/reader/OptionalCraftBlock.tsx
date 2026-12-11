import { useState } from 'react';
import type { OptionalCraft } from '../../types/story';

interface OptionalCraftBlockProps {
  craft: OptionalCraft;
}

export function OptionalCraftBlock({ craft }: OptionalCraftBlockProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="cv-float-btn"
        onClick={() => setIsOpen(true)}
      >
        Manualidad opcional
      </button>

      {isOpen && (
        <div
          className="cv-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={craft.title}
          onClick={() => setIsOpen(false)}
        >
          <div
            className="cv-modal-card cv-craft-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cv-craft-modal-head">
              <h3>{craft.title}</h3>
              <button
                type="button"
                className="cv-modal-close-inline"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar manualidad"
              >
                ✕
              </button>
            </div>

            <div className="cv-craft-modal-body">
              <strong>Materiales:</strong>
              <ul>
                {craft.materials.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <strong>Pasos:</strong>
              <ol>
                {craft.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
