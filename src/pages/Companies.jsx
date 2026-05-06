import CompanyCard from '../components/CompanyCard.jsx';
import DashboardPreview from '../components/DashboardPreview.jsx';
import GlowButton from '../components/GlowButton.jsx';
import PageShell from '../components/PageShell.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import WorkflowTimeline from '../components/WorkflowTimeline.jsx';
import { companies } from '../data/content.js';

export default function Companies() {
  return (
    <PageShell>
      <section className="subhero">
        <span className="kicker">Companies</span>
        <h1>Hire verified candidates without drowning in applications.</h1>
        <p>Post vacancies, view curated shortlists, and track interviews from one clean hiring command center.</p>
        <GlowButton to="/contact">Post Vacancy</GlowButton>
      </section>
      <Reveal className="section-wrap split">
        <DashboardPreview />
        <div>
          <SectionHeader kicker="Partner View" title="A premium dashboard for every hiring team" text="Track open roles, candidate ranking, interview pipeline, and recruitment progress from one place." />
        </div>
      </Reveal>
      <Reveal className="section-wrap">
        <SectionHeader kicker="Hiring Partners" title="Companies currently moving through the pipeline" center />
        <div className="company-list grid">
          {companies.map((company) => <CompanyCard key={company.name} company={company} />)}
        </div>
      </Reveal>
      <Reveal className="section-wrap">
        <WorkflowTimeline />
      </Reveal>
    </PageShell>
  );
}
