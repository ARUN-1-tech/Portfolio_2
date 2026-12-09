import React, { useEffect } from 'react';
import { FolderOpen, X } from 'lucide-react';

/**
 * Liquid glassmorphic modal/drawer that displays the remaining items inside a folder.
 */
export default function FolderModal({
  isOpen,
  onClose,
  title,
  subtitle,
  count,
  children,
  gridClassName = '',
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="folder-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className="folder-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="folder-modal-header">
          <div className="folder-modal-title-wrap">
            <div className="folder-modal-icon-badge">
              <FolderOpen size={20} />
            </div>
            <div>
              <div className="folder-modal-heading-row">
                <h3>{title}</h3>
                {typeof count === 'number' && (
                  <span className="folder-modal-count-pill">{count} items</span>
                )}
              </div>
              {subtitle && <p className="folder-modal-subtitle">{subtitle}</p>}
            </div>
          </div>

          <button
            type="button"
            className="cert-modal-close-btn"
            onClick={onClose}
            aria-label={`Close ${title}`}
          >
            <X size={20} />
          </button>
        </div>

        <div className="folder-modal-body" data-lenis-prevent>
          <div className={gridClassName}>{children}</div>
        </div>
      </div>
    </div>
  );
}
