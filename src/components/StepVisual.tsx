import { useRef } from 'react';
import { useInView } from 'framer-motion';

/** Анімовані ілюстрації кроків процесу (чистий CSS). Запускаються, коли блок потрапляє у viewport. */
const d = (n: number) => ({ '--d': `${(n*0.45).toFixed(2)}s` }) as React.CSSProperties;

function Tick() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path className="tick-path" d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export default function StepVisual({ kind }: { kind: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const cls = `sv ${go ? 'go' : ''}`;

  if (kind === 0)
    return (
      <div ref={ref} className={`${cls} chat`}>
        <div className="bub l a" style={d(0.3)}>Потрібен сайт для мого проєкту, але не знаю, з чого почати</div>
        <div className="bub r a" style={d(1.4)}>Розкажіть, для кого він і до якого терміну</div>
        <div className="bub l a" style={d(2.5)}>Для студентів, бажано до кінця місяця</div>
        <div className="bub l typing a" style={d(3.5)}><i /><i /><i /></div>
      </div>
    );

  if (kind === 1)
    return (
      <div ref={ref} className={`${cls} wire`}>
        <div className="wb top a" style={d(0.1)} />
        <div className="wrow">
          <div className="wcol">
            <div className="wb t1 a" style={d(0.4)} />
            <div className="wb t2 a" style={d(0.6)} />
            <div className="wb btn a" style={d(0.8)} />
          </div>
          <div className="wb img a" style={d(0.7)} />
        </div>
        <div className="wrow three">
          <div className="wb a" style={d(1.0)} />
          <div className="wb hot a" style={d(1.2)}>
            <svg className="cursor" viewBox="0 0 20 20" width="22" height="22"><path d="M3 2l13 7-6 1.5L7.5 17z" fill="#fff" stroke="#121214" strokeWidth="1.4" strokeLinejoin="round" /></svg>
          </div>
          <div className="wb a" style={d(1.4)} />
        </div>
      </div>
    );

  if (kind === 2)
    return (
      <div ref={ref} className={`${cls} browser`}>
        <div className="bwin">
          <i className="bload" />
          <div className="bbar"><i /><i /><i /><span>вашсайт.com.ua</span></div>
          <div className="bbody">
            <div className="bl h a" style={d(0.7)} />
            <div className="bl m a" style={d(0.9)} />
            <div className="bl b a" style={d(1.1)} />
          </div>
          <div className="toast"><i />Нова заявка з сайту<small>зараз</small></div>
        </div>
      </div>
    );

  return (
    <div ref={ref} className={`${cls} list`}>
      <div className="lh a" style={d(0.1)}><span style={{ font: 'inherit', color: 'inherit', textTransform: 'none', letterSpacing: 0 }}>Після запуску</span><span>цей тиждень</span></div>
      {['Оновити тарифи на сторінці послуг', 'Додати свіжий кейс у портфоліо', 'Перевірити, що заявки доходять', 'Пришвидшити завантаження сторінки'].map((t, i) => (
        <div className="li a" style={d(0.4 + i * 0.6)} key={t}>
          <i className="chk" style={d(0.8 + i * 0.6)}><Tick /></i>
          <span>{t}</span>
        </div>
      ))}
    </div>
  );
}
