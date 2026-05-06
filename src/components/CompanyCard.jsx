import MotionCard from './MotionCard.jsx';

export default function CompanyCard({ company, direction }) {
  return (
    <MotionCard className="company-card" direction={direction || 'right'}>
      <div className="company-logo">{company.logo}</div>
      <div>
        <h3>{company.name}</h3>
        <p>{company.industry}</p>
      </div>
      <div className="company-stats">
        <strong>{company.open}</strong>
        <span>Open jobs</span>
      </div>
      <small>{company.status}</small>
    </MotionCard>
  );
}
