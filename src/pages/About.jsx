import PageShell from '../components/PageShell.jsx';
import MotionCard from '../components/MotionCard.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import StatsGrid from '../components/StatsGrid.jsx';
import { trustPillars } from '../data/content.js';

export default function About() {
  return (
    <PageShell>
      <section className="subhero">
        <span className="kicker">About</span>
        <h1>A consultancy layer between hiring intent and talent quality.</h1>
        <p>Nexora blends workflow software, candidate intelligence, and human recruitment judgment.</p>
      </section>
      <Reveal className="section-wrap"><StatsGrid /></Reveal>
      <Reveal className="section-wrap">
        <SectionHeader kicker="Design Language" title="Minimal, futuristic, professional" center />
        <div className="card-grid four">
          {trustPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return <MotionCard className="trust-card" key={pillar.title} drift={index % 2 ? 18 : -18}><Icon size={25} /><h3>{pillar.title}</h3><p>{pillar.text}</p></MotionCard>;
          })}
        </div>
      </Reveal>
    </PageShell>
  );
}
