import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function GlowButton({ children, to, variant = 'primary', type = 'button' }) {
  const className = `button ${variant}`;
  const content = (
    <>
      <span>{children}</span>
      <ArrowRight size={18} />
    </>
  );

  if (to) {
    return <Link className={className} to={to}>{content}</Link>;
  }

  return <button className={className} type={type}>{content}</button>;
}
