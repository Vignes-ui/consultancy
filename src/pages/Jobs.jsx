import { useMemo, useState } from 'react';
import GlowButton from '../components/GlowButton.jsx';
import MotionCard from '../components/MotionCard.jsx';
import PageShell from '../components/PageShell.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { categories, jobs } from '../data/content.js';

export default function Jobs() {
  const [active, setActive] = useState('All');
  const filtered = useMemo(() => active === 'All' ? jobs : jobs.filter((job) => job.category === active), [active]);

  return (
    <PageShell>
      <section className="subhero">
        <span className="kicker">Jobs</span>
        <h1>Find roles matched by skill, intent, and consultant review.</h1>
        <p>Browse active vacancies and explore the kind of filters candidates can use before applying.</p>
      </section>
      <Reveal className="section-wrap">
        <div className="category-grid wide">
          {['All', ...categories].map((category) => <button className={active === category ? 'active' : ''} type="button" onClick={() => setActive(category)} key={category}>{category}</button>)}
        </div>
        <div className="job-list large">
          {filtered.map((job) => (
            <MotionCard className="job-row" key={job.title} drift={-18}>
              <div>
                <h3>{job.title}</h3>
                <p>{job.location} • {job.experience} • {job.type}</p>
              </div>
              <span>{job.salary}</span>
              <div className="tags">{job.skills.map((skill) => <small key={skill}>{skill}</small>)}</div>
              <GlowButton to="/candidates" variant="ghost">Apply</GlowButton>
            </MotionCard>
          ))}
        </div>
      </Reveal>
    </PageShell>
  );
}
