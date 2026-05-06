import { useEffect } from 'react';

export default function MouseHighlight() {
  useEffect(() => {
    const selector = [
      '.dashboard-widget',
      '.candidate-card',
      '.feature-card',
      '.trust-card',
      '.stat-card',
      '.job-row',
      '.workflow-step'
    ].join(',');

    const onMove = (event) => {
      const target = event.target.closest(selector);
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      target.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };

    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return null;
}
