import { motion } from 'framer-motion';
import CandidateCard from '../components/CandidateCard.jsx';
import CompanyCard from '../components/CompanyCard.jsx';
import DashboardPreview from '../components/DashboardPreview.jsx';
import FAQ from '../components/FAQ.jsx';
import GlowButton from '../components/GlowButton.jsx';
import MotionCard from '../components/MotionCard.jsx';
import PageShell from '../components/PageShell.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import StatsGrid from '../components/StatsGrid.jsx';
import WorkflowTimeline from '../components/WorkflowTimeline.jsx';
import {
  brandLogos,
  candidates,
  categories,
  companies,
  jobs,
  services,
  testimonials,
  trustPillars
} from '../data/content.js';

const entryDirections = ['left', 'right', 'top', 'diagonalLeft', 'diagonalRight', 'zoom', 'float', 'bottom'];
const candidateEntryDirections = ['left', 'top', 'zoom', 'right'];

export default function Home() {
  return (
    <PageShell>
      <section className="hero">
        <div className="hero-copy">
          <motion.span className="kicker" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}>Recruitment-Tech Consultancy</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 58, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}>
            Smart Hiring Starts Here
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 42 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}>
            Nexora connects companies with verified talent through structured screening,
            intelligent matching, and consultant-led shortlisting.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}>
            <GlowButton to="/jobs">Find Jobs</GlowButton>
            <GlowButton to="/companies" variant="secondary">Hire Talent</GlowButton>
            <GlowButton to="/contact" variant="ghost">Book Consultation</GlowButton>
          </motion.div>
        </div>
        <div className="hero-visual">
          <DashboardPreview />
        </div>
      </section>

      <Reveal className="logo-strip">
        <div className="logo-track">
          {[...brandLogos, ...brandLogos].map((logo, index) => <span key={`${logo}-${index}`}>{logo}</span>)}
        </div>
      </Reveal>

      <Reveal className="section-wrap">
        <StatsGrid />
      </Reveal>

      <Reveal className="section-wrap">
        <SectionHeader
          kicker="Verified Candidates"
          title="Candidate profiles built for fast decisions"
          text="Every card highlights match score, skills, experience, and availability so teams can move from review to interview faster."
          center
        />
        <div className="card-grid four">
          {candidates.map((candidate, index) => (
            <CandidateCard key={candidate.name} candidate={candidate} direction={candidateEntryDirections[index]} />
          ))}
        </div>
      </Reveal>

      <Reveal className="section-wrap split">
        <div>
          <SectionHeader
            kicker="Hiring Partners"
            title="Companies see hiring status without chasing updates"
            text="Open positions, shortlist readiness, and interview movement are organized into clean recruitment workflow cards."
          />
          <div className="company-list">
          {companies.map((company, index) => <CompanyCard key={company.name} company={company} direction={entryDirections[index + 1]} />)}
          </div>
        </div>
        <div className="analytics-panel">
          <div className="chart-card">
            <span>Applications</span>
            <div className="bars">
              {[46, 72, 58, 86, 64, 92, 76].map((height, index) => <i style={{ height: `${height}%` }} key={index}></i>)}
            </div>
          </div>
          <div className="funnel-card">
            {['Applied', 'Screened', 'Matched', 'Interview'].map((item, index) => <span key={item} style={{ width: `${100 - index * 17}%` }}>{item}</span>)}
          </div>
        </div>
      </Reveal>

      <Reveal className="section-wrap">
        <SectionHeader kicker="Services" title="Recruitment solutions with a product-grade experience" center />
        <div className="card-grid four">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <MotionCard className="feature-card" key={service.title} direction={entryDirections[index]}>
                <Icon size={26} />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </MotionCard>
            );
          })}
        </div>
      </Reveal>

      <Reveal className="section-wrap">
        <SectionHeader
          kicker="Hiring Workflow"
          title="From vacancy to final hiring, every step stays visible"
          center
        />
        <WorkflowTimeline />
      </Reveal>

      <Reveal className="section-wrap split reverse">
        <div className="match-animation">
          {candidates.slice(0, 3).map((candidate, index) => (
            <motion.div
              className="match-row"
              key={candidate.name}
              animate={{ x: [0, index % 2 ? 8 : -8, 0] }}
              transition={{ duration: 4 + index, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span>{candidate.role}</span>
              <strong>{candidate.match}% Match</strong>
            </motion.div>
          ))}
        </div>
        <div>
          <SectionHeader
            kicker="Live Matching"
            title="Candidate match animation for role-fit clarity"
            text="Profiles are ranked by skill fit, salary range, location, availability, and consultant review."
          />
          <div className="category-grid">
            {categories.map((category) => <button type="button" key={category}>{category}</button>)}
          </div>
        </div>
      </Reveal>

      <Reveal className="section-wrap">
        <SectionHeader kicker="Search Demo" title="Interactive job filters, without portal clutter" center />
        <div className="job-demo">
          <div className="filter-row">
            {['Location', 'Experience', 'Salary', 'Skills'].map((filter) => <button type="button" key={filter}>{filter}</button>)}
          </div>
          <div className="job-list">
            {jobs.map((job, index) => (
              <MotionCard className="job-row" key={job.title} direction={entryDirections[index + 1]}>
                <div>
                  <h3>{job.title}</h3>
                  <p>{job.location} • {job.experience} • {job.type}</p>
                </div>
                <span>{job.salary}</span>
                <div className="tags">{job.skills.map((skill) => <small key={skill}>{skill}</small>)}</div>
              </MotionCard>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="section-wrap">
        <SectionHeader kicker="Trust Layer" title="Built for serious hiring decisions" center />
        <div className="card-grid four">
          {trustPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <MotionCard className="trust-card" key={pillar.title} direction={entryDirections[index + 2]}>
                <Icon size={25} />
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </MotionCard>
            );
          })}
        </div>
      </Reveal>

      <Reveal className="section-wrap">
        <SectionHeader kicker="Testimonials" title="Hiring teams and candidates trust the process" center />
        <div className="testimonial-slider">
          {testimonials.map((testimonial, index) => (
            <MotionCard className="testimonial-card" key={testimonial.name} direction={entryDirections[index + 3]}>
              <div>{Array.from({ length: testimonial.stars }).map((_, index) => <span key={index}>*</span>)}</div>
              <p>{testimonial.quote}</p>
              <strong>{testimonial.name}</strong>
              <small>{testimonial.role}</small>
            </MotionCard>
          ))}
        </div>
      </Reveal>

      <Reveal className="section-wrap">
        <SectionHeader kicker="FAQ" title="Questions before you start" center />
        <FAQ />
      </Reveal>

      <Reveal className="final-cta">
        <h2>Ready To Build Your Team?</h2>
        <p>Start with a vacancy, candidate profile, or consultation. Nexora turns hiring noise into a clear shortlist.</p>
        <div className="hero-actions">
          <GlowButton to="/companies">Hire Now</GlowButton>
          <GlowButton to="/candidates" variant="secondary">Register Candidate</GlowButton>
          <GlowButton to="/contact" variant="ghost">Contact Us</GlowButton>
        </div>
      </Reveal>
    </PageShell>
  );
}
