import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { stats } from '../data/content.js';
import MotionCard from './MotionCard.jsx';

function CountValue({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const numeric = Number.parseInt(value, 10);
  const count = useMotionValue(0);
  const spring = useSpring(count, { stiffness: 70, damping: 18 });
  const display = useTransform(spring, (latest) => {
    if (Number.isNaN(numeric)) return value;
    const suffix = value.replace(String(numeric), '');
    return `${Math.round(latest)}${suffix}`;
  });

  useEffect(() => {
    if (inView && !Number.isNaN(numeric)) count.set(numeric);
  }, [count, inView, numeric]);

  return <motion.strong ref={ref}>{display}</motion.strong>;
}

export default function StatsGrid() {
  return (
    <div className="stats-grid">
      {stats.map((stat) => (
        <MotionCard className="stat-card" key={stat.label} drift={-18}>
          <CountValue value={stat.value} />
          <span>{stat.label}</span>
        </MotionCard>
      ))}
    </div>
  );
}
