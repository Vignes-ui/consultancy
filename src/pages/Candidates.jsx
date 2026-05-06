import CandidateCard from '../components/CandidateCard.jsx';
import GlowButton from '../components/GlowButton.jsx';
import PageShell from '../components/PageShell.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { candidates } from '../data/content.js';

export default function Candidates() {
  return (
    <PageShell>
      <section className="subhero">
        <span className="kicker">Candidates</span>
        <h1>Register once and get matched with suitable opportunities.</h1>
        <p>Your profile is screened, strengthened, and referred only where the fit is meaningful.</p>
        <GlowButton to="/login-register">Register Candidate</GlowButton>
      </section>
      <Reveal className="section-wrap">
        <SectionHeader kicker="Profile System" title="Candidate cards companies can actually evaluate" center />
        <div className="card-grid four">
          {candidates.map((candidate) => <CandidateCard key={candidate.name} candidate={candidate} />)}
        </div>
      </Reveal>
      <Reveal className="section-wrap">
        <div className="candidate-form">
          {['Full name', 'Email', 'Phone', 'Role', 'Experience', 'Skills', 'Expected salary', 'Location'].map((field) => <input key={field} placeholder={field} />)}
          <textarea placeholder="Career goals and preferred roles" rows="5"></textarea>
          <GlowButton type="submit">Submit Profile</GlowButton>
        </div>
      </Reveal>
    </PageShell>
  );
}
