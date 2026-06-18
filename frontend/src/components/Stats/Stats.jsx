import { useEffect, useRef, useState } from 'react';
import styles from './Stats.module.css';

const STATS = [
  { num: 30,   suffix: '%',  prefix: 'до ', label: 'Дешевле дилерских цен',    desc: 'реальная экономия' },
  { num: 100,  suffix: '%',  prefix: '',    label: 'Проверка VIN и документов', desc: 'каждой единицы' },
  { num: 48,   suffix: ' ч', prefix: '',    label: 'Среднее время до сделки',   desc: 'с момента заявки' },
  { num: 11.9, suffix: '%',  prefix: '',    label: 'Ставка по кредиту',         desc: 'от партнёров' },
];

function AnimatedNum({ num, suffix, prefix, active }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1400;
    const start = performance.now();
    const raf = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const cur = num % 1 === 0
        ? Math.round(ease * num)
        : Math.round(ease * num * 10) / 10;
      setDisplay(cur);
      if (t < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [active, num]);

  return <span>{prefix}{display}{suffix}</span>;
}

export default function Stats() {
  const [active, setActive] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.stats} ref={ref}>
      {STATS.map(s => (
        <div className={styles.stat} key={s.label}>
          <div className={styles.val}>
            <AnimatedNum num={s.num} suffix={s.suffix} prefix={s.prefix} active={active} />
          </div>
          <div className={styles.label}>{s.label}</div>
          <div className={styles.desc}>{s.desc}</div>
        </div>
      ))}
    </div>
  );
}
