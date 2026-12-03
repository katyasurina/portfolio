import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SplitChars from './SplitChars';
import { SITE } from '../data/site';

interface Props {
  /** викликається, коли штора починає підніматись (час змонтувати сторінку) */
  onExitStart: () => void;
  /** викликається, коли штора повністю зникла */
  onDone: () => void;
}

/** Чорний екран зі словом «Портфоліо», після якого штора піднімається й відкриває сайт */
export default function Preloader({ onExitStart, onDone }: Props) {
  const reduce = useReducedMotion();

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    const t1 = window.setTimeout(onExitStart, reduce ? 0 : 2150);
    return () => {
      window.clearTimeout(t1);
      document.documentElement.style.overflow = '';
    };
  }, [onExitStart, reduce]);

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      animate={{ y: '-100%' }}
      transition={{ duration: reduce ? 0.01 : 0.95, delay: reduce ? 0 : 2.15, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={onDone}
    >
      <div className="pl-center">
        <h1 className="pl-word" aria-label="Портфоліо">
          <SplitChars text="ПОРТФОЛІО" delay={0.25} step={0.07} />
        </h1>
        <motion.div
          className="pl-bar"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.55, ease: [0.65, 0, 0.35, 1] }}
        />
      </div>
      <motion.span
        className="pl-cap"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        {SITE.name} · {SITE.year}
      </motion.span>
    </motion.div>
  );
}
