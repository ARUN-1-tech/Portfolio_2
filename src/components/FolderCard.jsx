import React, { useRef } from 'react';
import { FolderOpen, ArrowUpRight } from 'lucide-react';

/**
 * Liquid glassmorphic folder card placed at the last slot of row 2.
 * Displays a 2x2 mini preview of remaining items and opens the folder modal on click.
 */
export default function FolderCard({
  title,
  remainingCount,
  previews = [],
  onClick,
  variant = 'skill',
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <button
      type="button"
      ref={cardRef}
      className={`glass-card liquid-folder-card liquid-folder-${variant}`}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      aria-label={`Open ${title} folder (${remainingCount} more items)`}
    >
      {/* Folder top tab */}
      <span className="liquid-folder-tab" aria-hidden="true" />

      {/* Count pill */}
      <span className="liquid-folder-count">+{remainingCount} more</span>

      {/* 2x2 Mini Preview Window */}
      <div className="liquid-folder-preview">
        {previews.slice(0, 4).map((preview, idx) => (
          <div key={idx} className="liquid-folder-preview-slot">
            {preview}
          </div>
        ))}
        {previews.length === 0 && (
          <div className="liquid-folder-empty-icon">
            <FolderOpen size={28} />
          </div>
        )}
      </div>

      {/* Folder Footer */}
      <div className="liquid-folder-info">
        <div className="liquid-folder-title-row">
          <FolderOpen size={17} className="liquid-folder-icon" />
          <span className="liquid-folder-title">{title}</span>
        </div>
        <span className="liquid-folder-subtitle">
          View remaining {remainingCount} <ArrowUpRight size={13} />
        </span>
      </div>
    </button>
  );
}
