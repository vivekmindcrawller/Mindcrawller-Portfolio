import { useEffect, useState } from 'react';
const LINKS = [['#services', 'Services'], ['#portfolio', 'Work'], ['#stack', 'Tools'], ['#process', 'Process'], ['#testimonials', 'Reviews']];
export default function Header({ theme, onTheme }) {
  const [sc, setSc] = useState(false), [open, setOpen] = useState(false), [prog, setProg] = useState(0);
  useEffect(() => {
    const on = () => { setSc(scrollY > 30); setProg(scrollY / (document.documentElement.scrollHeight - innerHeight) * 100); };
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return (<>
    <div id="bar" style={{ width: prog + '%' }} />
    <header id="hd" className={sc ? 's' : ''}><div className="wrap"><nav>
      <a href="#home" className="brand" role="img" aria-label="MindCrawller Global, empowering decision making" />
      <div className={'links' + (open ? ' open' : '')} onClick={e => e.target.tagName === 'A' && setOpen(false)}>
        {LINKS.map(([h, t]) => <a key={h} href={h}>{t}</a>)}
        <a href="#contact" className="btn p" style={{ padding: '10px 22px', color: '#fff' }}>Start a Conversation</a>
      </div>
      <div className="tools">
        <button className="btn ic" onClick={onTheme} aria-label="Toggle theme">{theme === 'dark' ? '☾' : '☀'}</button>
        <button className="btn ic burger" onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open}>☰</button>
      </div>
    </nav></div></header></>);
}
