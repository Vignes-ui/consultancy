import PageShell from '../components/PageShell.jsx';
import MotionCard from '../components/MotionCard.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { services } from '../data/content.js';

export default function Services() {
  return (
    <PageShell>
      <section className="subhero">
        <span className="kicker">Services</span>
        <h1>Recruitment services shaped like a modern product workflow.</h1>
        <p>Screening, matching, coordination, and guidance wrapped into one recruitment-tech operating system.</p>
      </section>
      <Reveal className="section-wrap">
        <SectionHeader kicker="What We Do" title="Core consultancy services" center />
        <div className="card-grid four">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <MotionCard className="feature-card" key={service.title} drift={index % 2 ? 18 : -18}>
                <Icon size={26} />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </MotionCard>
            );
          })}
        </div>
      </Reveal>
    </PageShell>
  );
}
