import { motion } from 'framer-motion';

const directionMap = {
  bottom: { x: 0, y: 96, rotate: 0, scale: 0.9 },
  top: { x: 0, y: -96, rotate: 0, scale: 0.9 },
  left: { x: -48, y: 34, rotate: -1.4, scale: 0.92 },
  right: { x: 48, y: 34, rotate: 1.4, scale: 0.92 },
  diagonalLeft: { x: -42, y: 84, rotate: -1.8, scale: 0.9 },
  diagonalRight: { x: 42, y: 84, rotate: 1.8, scale: 0.9 },
  zoom: { x: 0, y: 0, rotate: 0, scale: 0.78 },
  float: { x: 0, y: -42, rotate: 1.2, scale: 0.86 }
};

export default function MotionCard({ as = 'article', className = '', children, drift = 0, direction }) {
  const Component = motion[as] || motion.article;
  const entry = direction ? directionMap[direction] || directionMap.bottom : {
    x: drift * 1.8,
    y: 78,
    scale: 0.9,
    rotate: drift > 0 ? 2.6 : -2.6
  };

  return (
    <Component
      className={className}
      variants={{
        hidden: {
          opacity: 0,
          x: entry.x,
          y: entry.y,
          scale: entry.scale,
          rotate: entry.rotate
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotate: 0,
          transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] }
        }
      }}
      whileHover={{
        y: -9,
        scale: 1.012,
        transition: { type: 'spring', stiffness: 180, damping: 22, mass: 0.5 }
      }}
      whileTap={{ scale: 0.985 }}
    >
      {children}
    </Component>
  );
}
