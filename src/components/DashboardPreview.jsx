import { motion } from 'framer-motion';
import { candidates, dashboardWidgets } from '../data/content.js';
import CandidateCard from './CandidateCard.jsx';
import MotionCard from './MotionCard.jsx';

export default function DashboardPreview() {
  return (
    <motion.div
      className="dashboard-preview"
      initial={{ opacity: 0, y: 70, scale: 0.92, rotateX: 5 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="dashboard-bar">
        <span></span>
        <span></span>
        <span></span>
        <strong>Hiring Command Center</strong>
      </div>
      <div className="dashboard-grid">
        {dashboardWidgets.map((widget, index) => {
          const Icon = widget.icon;
          return (
            <MotionCard className="dashboard-widget" key={widget.label} direction={['top', 'right', 'left', 'zoom'][index]}>
              <Icon size={22} />
              <strong>{widget.value}</strong>
              <span>{widget.label}</span>
              <small>{widget.trend}</small>
            </MotionCard>
          );
        })}
      </div>
      <div className="pipeline">
        {['Applied', 'Screened', 'Shortlisted', 'Interview', 'Offer'].map((stage, index) => (
          <div key={stage}>
            <span>{stage}</span>
            <strong>{[216, 128, 62, 28, 14][index]}</strong>
          </div>
        ))}
      </div>
      <div className="routing-graphic" aria-hidden="true">
        <span>Resume</span>
        <i></i>
        <span>Screen</span>
        <i></i>
        <span>Match</span>
        <i></i>
        <span>Hire</span>
      </div>
      <div className="ranked-row">
        {candidates.slice(0, 2).map((candidate) => <CandidateCard key={candidate.name} candidate={candidate} compact />)}
      </div>
    </motion.div>
  );
}
