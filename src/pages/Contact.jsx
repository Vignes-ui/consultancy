import GlowButton from '../components/GlowButton.jsx';
import PageShell from '../components/PageShell.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Contact() {
  return (
    <PageShell>
      <section className="subhero">
        <span className="kicker">Contact</span>
        <h1>Book a consultation or start a hiring mandate.</h1>
        <p>Tell us what you are hiring for, and the consultancy team will shape the next step.</p>
      </section>
      <Reveal className="section-wrap contact-grid">
        <div className="contact-panel">
          <h2>Hiring Desk</h2>
          <p>hello@nexoratalent.co</p>
          <p>+91 98765 43210</p>
          <p>Bengaluru, India</p>
        </div>
        <form className="candidate-form">
          {['Name', 'Email', 'Phone', 'Company / Role'].map((field) => <input key={field} placeholder={field} />)}
          <textarea placeholder="Tell us about your requirement" rows="6"></textarea>
          <GlowButton type="submit">Send Enquiry</GlowButton>
        </form>
      </Reveal>
    </PageShell>
  );
}
