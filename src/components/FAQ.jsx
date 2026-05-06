import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { faqs } from '../data/content.js';

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <div className="faq">
      {faqs.map(([question, answer], index) => (
        <button className={`faq-item ${active === index ? 'active' : ''}`} type="button" key={question} onClick={() => setActive(active === index ? -1 : index)}>
          <span>
            <strong>{question}</strong>
            <p>{answer}</p>
          </span>
          <ChevronDown size={20} />
        </button>
      ))}
    </div>
  );
}
