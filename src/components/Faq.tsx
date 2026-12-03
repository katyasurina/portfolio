import { useState } from 'react';
import { FAQ } from '../data/content';
import Reveal from './Reveal';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq">
      <div className="wrap faq-grid">
        <Reveal className="faq-head">
          <span className="eyebrow">FAQ</span>
          <h2 className="faq-h">Що зазвичай<br />питають</h2>
        </Reveal>
        <Reveal className="faq">
          {FAQ.map(([q, a], i) => (
            <div className={`q ${open === i ? 'open' : ''}`} key={q}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                <span>{q}</span>
                <i className="pl" />
              </button>
              <div className="a"><div><p>{a}</p></div></div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
