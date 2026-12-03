import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { TOOLS } from '../data/content';
import { SITE } from '../data/site';
import Reveal from './Reveal';
import BigTitle from './BigTitle';

export default function About() {
  const [first] = SITE.name.split(' ');
  const rr = useRef<HTMLDivElement>(null);
  const go = useInView(rr, { once: true, margin: '0px 0px -15% 0px' });
  return (
    <section id="about" className="alt">
      <div className="wrap about">
        <Reveal className="about-l">
          <BigTitle eyebrow="Хто я" lines={[{ text: 'Привіт,', v: 'solid' }, { text: `я ${first}`, v: 'serif', indent: 8 }]} />
          <div className="photos">
            <div className="p p1"><img src="/assets/about-1.jpg" alt="Катерина біля озера" /></div>
            <div className="p p2"><img src="/assets/about-2.jpg" alt="Катерина в осінньому парку" /></div>
            <div className="p p3"><img src="/assets/about-3.jpg" alt="Катерина в кафе" /></div>
          </div>
        </Reveal>
        <Reveal className={`about-r ${go ? "go" : ""}`}><div ref={rr}>
          <p className="lead">Я full-stack розробниця. Роблю інтерфейси, які приємно використовувати, <mark>і сама підключаю їх до справжнього бекенду</mark>.</p>
          <p>Навчаюсь, будую власні продукти й беру проєкти від лендінгів до повноцінних застосунків. Мені подобається, коли <mark>дизайн і код працюють разом</mark>: чітка типографіка, помірні анімації, швидке завантаження й жодного зайвого шуму.</p>
          <p>Працюю напряму: <mark>ви спілкуєтесь зі мною, а не з менеджером</mark>, тому всі правки й питання вирішуються швидко.</p>
          <ul className="stack">{TOOLS.map((t) => <li key={t}>{t}</li>)}</ul>
        </div></Reveal>
      </div>
    </section>
  );
}
