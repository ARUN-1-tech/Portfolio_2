import { useState, useEffect } from 'react';

/**
 * Observes a CSS Grid container and returns the current number of rendered columns.
 * Used to cap grids to 2 rows with a folder card in the last slot of row 2.
 */
export default function useGridColumns(gridRef, fallbackColumns = 4, deps = []) {
  const [columns, setColumns] = useState(fallbackColumns);

  const depKey = JSON.stringify(deps);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const updateColumns = () => {
      const style = window.getComputedStyle(el);
      const templateCols = style.getPropertyValue('grid-template-columns');
      if (templateCols && templateCols !== 'none') {
        const count = templateCols.trim().split(/\s+/).length;
        if (count > 0) {
          setColumns(count);
          return;
        }
      }
      setColumns(fallbackColumns);
    };

    updateColumns();

    const observer = new ResizeObserver(updateColumns);
    observer.observe(el);
    window.addEventListener('resize', updateColumns);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateColumns);
    };
  }, [gridRef, fallbackColumns, depKey]);

  return columns;
}
