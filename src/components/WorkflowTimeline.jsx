import { workflow } from '../data/content.js';
import MotionCard from './MotionCard.jsx';

export default function WorkflowTimeline() {
  return (
    <div className="workflow-timeline">
      {workflow.map((step, index) => {
        const Icon = step.icon;
        return (
          <MotionCard className="workflow-step" key={step.title} drift={index % 2 ? 20 : -20}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <Icon size={22} />
            <strong>{step.title}</strong>
          </MotionCard>
        );
      })}
    </div>
  );
}
