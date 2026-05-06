import { useEffect, useState } from 'react';

let rippleId = 0;

export default function ClickRipple() {
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    const onPointerDown = (event) => {
      const id = rippleId;
      rippleId += 1;
      setRipples((current) => [...current, { id, x: event.clientX, y: event.clientY }]);
      window.setTimeout(() => {
        setRipples((current) => current.filter((ripple) => ripple.id !== id));
      }, 620);
    };

    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  return (
    <div className="click-ripples" aria-hidden="true">
      {ripples.map((ripple) => (
        <span key={ripple.id} style={{ left: ripple.x, top: ripple.y }} />
      ))}
    </div>
  );
}
