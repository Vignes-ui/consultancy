import { motion } from 'framer-motion';

const directionMap = {
  bottom: { x: 0, y: 96, rotate: 0, scale: 0.9 },
  top: { x: 0, y: -96, rotate: 0, scale: 0.9 },
  left: { x: -42, y: 34, rotate: -1.2, scale: 0.92 },
  right: { x: 42, y: 34, rotate: 1.2, scale: 0.92 },
  diagonalLeft: { x: -36, y: 84, rotate: -1.5, scale: 0.9 },
  diagonalRight: { x: 36, y: 84, rotate: 1.5, scale: 0.9 },
  zoom: { x: 0, y: 0, rotate: 0, scale: 0.78 },
  float: { x: 0, y: -42, rotate: 1.2, scale: 0.86 }
};

export default function CandidateCard({ candidate, compact = false, direction = 'bottom' }) {
  const entry = directionMap[direction] || directionMap.bottom;

  return (
    <motion.article
      className={`candidate-card ${compact ? 'compact' : ''}`}
      variants={{
        hidden: { opacity: 0, x: entry.x, y: entry.y, scale: entry.scale, rotate: entry.rotate },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] }
        }
      }}
      whileHover={{ y: -8, rotateX: 1.2, rotateY: -1.2, scale: 1.012, transition: { type: 'spring', stiffness: 180, damping: 22, mass: 0.5 } }}
      whileTap={{ scale: 0.985 }}
    >
      <div className="candidate-top">
        <div className="avatar">{candidate.image}</div>
        <span className="match">{candidate.match}% Match</span>
      </div>
      <h3>{candidate.name}</h3>
      <p>{candidate.role}</p>
      <div className="tags">
        {candidate.skills.map((skill) => <span key={skill}>{skill}</span>)}
      </div>
      <div className="candidate-meta">
        <span>{candidate.experience} Experience</span>
        <strong>{candidate.status}</strong>
      </div>
      {!compact && <button type="button">View Profile</button>}
    </motion.article>
  );
}
