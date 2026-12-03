import SplitChars from '../components/SplitChars';
import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import type { Project } from '../data/projects';
import { SITE } from '../data/site';
import Reveal from '../components/Reveal';

function Shot({ src, p, caption }: { src: string; p: Project; caption?: string }) {
  return (
    <figure className="shot">
      {src ? (
        <>
          <div className="bar"><i /><i /><i /></div>
          <img src={src} alt={p.title} />
        </>
      ) : (
        <div className="empty">{p.wip ? 'Скріншоти зʼявляться після запуску' : 'Додай скріншот у public/assets/'}</div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function Case() {
  const { slug } = useParams();
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  const p = PROJECTS[i];

  useEffect(() => {
    if (p) document.title = `${p.title} — ${SITE.name}`;
  }, [p]);

  if (!p) return <Navigate to="/" replace />;
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const rows: { kind: string; items: [string, number][] }[] = [];
  p.gallery.forEach((g, idx) => {
    const kind = p.layout?.[idx] ?? 'full';
    const cap = kind === 'half' ? 2 : kind === 'third' ? 3 : 1;
    const last = rows[rows.length - 1];
    if (last && last.kind === kind && last.items.length < cap) last.items.push([g, idx]);
    else rows.push({ kind, items: [[g, idx]] });
  });

  return (
    <main>
      <section className="case-hero">
        <div className="wrap">
          <span className="eyebrow">{p.n} · {p.kind}</span>
          <h1 className="fade"><SplitChars text={p.title.toUpperCase()} step={0.05} /></h1>
          <p className="sub fade" style={{ animationDelay: '.15s' }}>{p.short}</p>
          <div className="facts fade" style={{ animationDelay: '.3s' }}>
            <div><span>Рік</span><b>{p.year}</b></div>
            <div><span>Роль</span><b>Дизайн і розробка</b></div>
            <div><span>Стек</span><b>{p.tags.slice(0, 3).join(' · ')}</b></div>
            <div>
              <span>Посилання</span>
              <b>
                {p.live && <a href={p.live} target="_blank" rel="noopener">Сайт ↗</a>}{' '}
                {p.repo && <a href={p.repo} target="_blank" rel="noopener">GitHub ↗</a>}
                {!p.live && !p.repo && 'Скоро'}
              </b>
            </div>
          </div>
        </div>
      </section>

      <Reveal className="wrap case-shot">
        {p.image || !p.cover ? (
          <Shot src={p.image} p={p} />
        ) : (
          <figure className="shot mockshot" style={{ background: p.bg }}>
            <img src={p.cover} alt={p.title} />
          </figure>
        )}
      </Reveal>

      <div className="wrap case-rows">
        {p.context && <Reveal className="crow"><span className="eyebrow">Контекст</span><p className="big">{p.context}</p></Reveal>}
        <Reveal className="crow"><span className="eyebrow">Задача</span><p className="big">{p.task}</p></Reveal>
        {p.features && (
          <Reveal className="crow">
            <span className="eyebrow">Можливості</span>
            <div className="feat">
              {p.features.map(([t, d], k) => (
                <div className="fc" key={t}><i>{String(k + 1).padStart(2, '0')}</i><h3>{t}</h3><p>{d}</p></div>
              ))}
            </div>
          </Reveal>
        )}
        <Reveal className="crow">
          <span className="eyebrow">Що зроблено</span>
          <ul className="lines">{p.solution.map((s) => <li key={s}>{s}</li>)}</ul>
        </Reveal>
      </div>

      {p.gallery.length > 0 && (
        <div className="wrap gal">
          {rows.map((r, k) => (
            <Reveal key={k} className={`grow ${r.kind}`}>
              {r.items.map(([g, idx]) => <Shot key={g} src={g} p={p} caption={p.captions?.[idx]} />)}
            </Reveal>
          ))}
        </div>
      )}

      <div className="wrap case-rows">
        <Reveal className="crow"><span className="eyebrow">Стек</span><ul className="stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul></Reveal>
        {p.results && (
          <Reveal className="crow"><span className="eyebrow">Результат</span><ul className="lines">{p.results.map((s) => <li key={s}>{s}</li>)}</ul></Reveal>
        )}
        <Reveal className="crow"><span className="eyebrow">Що дав проєкт</span><p className="big">{p.learned}</p></Reveal>
      </div>

      <Link className="next" to={`/case/${next.slug}`}>
        <div className="wrap">
          <div><span className="eyebrow">Наступний проєкт</span><b>{next.title}</b></div>
          <span className="btn solid">Дивитись ↗</span>
        </div>
      </Link>
    </main>
  );
}
