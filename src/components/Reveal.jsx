import { motion } from 'framer-motion';

export default function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.section
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.18, margin: '-8% 0px -8% 0px' }}
      variants={{
        hidden: { opacity: 0, y: 36, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.9,
            delay,
            ease: [0.16, 1, 0.3, 1],
            staggerChildren: 0.14,
            delayChildren: 0.08
          }
        }
      }}
    >
      {children}
    </motion.section>
  );
}
