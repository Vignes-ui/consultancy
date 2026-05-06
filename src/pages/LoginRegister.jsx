import GlowButton from '../components/GlowButton.jsx';
import PageShell from '../components/PageShell.jsx';

export default function LoginRegister() {
  return (
    <PageShell>
      <section className="subhero auth-hero">
        <span className="kicker">Login / Register</span>
        <h1>Access the recruitment workspace.</h1>
        <p>Choose candidate registration, company hiring access, or consultant login.</p>
      </section>
      <section className="section-wrap auth-grid">
        {['Candidate', 'Company', 'Consultant'].map((type) => (
          <form className="auth-card" key={type}>
            <h2>{type} Access</h2>
            <input placeholder="Email" type="email" />
            <input placeholder="Password" type="password" />
            <GlowButton type="submit">{type === 'Candidate' ? 'Register / Login' : 'Continue'}</GlowButton>
          </form>
        ))}
      </section>
    </PageShell>
  );
}
