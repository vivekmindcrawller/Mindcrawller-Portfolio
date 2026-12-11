import { useCallback, useEffect, useState } from 'react';
import Icon from './Icon';
import MK from './Mockups';
import { S, P, F, K, ST, W, Q } from '../data';

export function Services() {
  return (<section className="bg2"><div className="wrap">
    <div id="services" className="head center rv"><span className="eyebrow">Capabilities</span><h2>Everything you need to <span className="grad">move forward</span></h2><p className="lead">A focused mix of strategy, design, technology and growth support for modern businesses.</p></div>
    <div className="g3" id="svc">{S.map(([k, t, d]) => <div className="glass card rv" key={t}><div className="ico"><Icon k={k} /></div><h3>{t}</h3><p>{d}</p></div>)}</div>
  </div></section>);
}

export function Portfolio() {
  const [f, setF] = useState('all');
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.querySelectorAll('#prj .proj:not(.hide)').forEach(card => card.classList.add('in'));
    });
    return () => cancelAnimationFrame(frame);
  }, [f]);
  const open = (e, url) => { if (e.target.closest('a')) return; if (url) window.open(url, '_blank', 'noopener'); else location.hash = 'contact'; };
  return (<section><div className="wrap">
    <div id="portfolio" className="head center rv"><span className="eyebrow">Selected work</span><h2>Digital experiences built to <span className="grad">make an impact</span></h2><p className="lead">Explore a selection of live websites and app experiences delivered for our clients.</p></div>
    <div className="filters rv">{F.map(([k, t]) => <button key={k} className={'f' + (f === k ? ' on' : '')} onClick={() => setF(k)}>{t}</button>)}</div>
    <div className="g3" id="prj">
      {P.map(([c, key, title, desc, tags, bg, label, url, extraUrl, image]) => (
        <article key={title} className={'glass proj rv' + (f !== 'all' && c !== f ? ' hide' : '') + (key === 'app' ? ' project-app' : '') + (key === 'yoga' ? ' project-yoga' : '')} onClick={e => open(e, url)}>
          <div className="th" style={{ background: bg }}><div className="m">{MK[key]({ image, title })}</div><div className="ov">Visit live project &#8599;</div></div>
          <div className="pb"><div className="cat">{label}{url ? ' · Live' : ''}</div><h3>{title}</h3><p>{desc}</p>
            <div className="tech">{tags.map(t => <b key={t}>{t}</b>)}</div>
            {url && <div className="project-links"><a className="more" href={url} target="_blank" rel="noopener noreferrer">{extraUrl ? 'Android app ↗' : 'Visit project ↗'}</a>{extraUrl && <a className="more" href={extraUrl} target="_blank" rel="noopener noreferrer">iOS app ↗</a>}</div>}</div>
        </article>))}
    </div>
  </div></section>);
}

export function Tools() {
  return (<section className="bg2" style={{ padding: '80px 0' }}><div className="wrap center">
    <div id="stack" className="rv"><span className="eyebrow">Tech Stack</span><h2>Tools &amp; Technologies We Work With</h2></div>
    <div className="stack rv">{K.map(k => <span key={k}>{k}</span>)}</div>
  </div></section>);
}

export function Process() {
  return (<section><div className="wrap">
    <div id="process" className="head center rv"><span className="eyebrow">Our process</span><h2>A clear path from idea to <span className="grad">launch</span></h2><p className="lead">Focused collaboration, visible progress and dependable support at every stage.</p></div>
    <div className="g4">{ST.map(([t, d], i) => <div className="glass step rv" key={t}><div className="n">0{i + 1}</div><h3>{t}</h3><p>{d}</p></div>)}</div>
    <div className="g3" style={{ marginTop: 60 }}>{W.map(([k, t, d]) => <div className="glass card rv" key={t}><div className="ico"><Icon k={k} /></div><h3>{t}</h3><p>{d}</p></div>)}</div>
  </div></section>);
}

const REVIEW_PAGES = Array.from({ length: Math.ceil(Q.length / 3) }, (_, page) => Q.slice(page * 3, page * 3 + 3));

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = useCallback(() => setActive(index => (index + 1) % REVIEW_PAGES.length), []);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(next, 5200);
    return () => window.clearInterval(timer);
  }, [next, paused]);

  return (<section className="bg2"><div className="wrap">
    <div id="testimonials" className="head center rv"><span className="eyebrow">Client perspective</span><h2>Words that <span className="grad">matter</span></h2><p className="lead">A preview of the thoughtful, collaborative experience we aim to deliver on every project.</p></div>
    <div className={'testimonial-carousel' + (paused ? ' paused' : '')} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel" aria-label="Client reviews">
      <div className="testimonial-track" style={{ transform: `translate3d(-${active * 100}%, 0, 0)` }}>
        {REVIEW_PAGES.map((page, pageIndex) => <div className="review-page" key={pageIndex}>
          {page.map(([n, , rating, text]) => <article className="glass q" key={n}>
            <div className="quote-mark">&ldquo;</div><div className="rating" aria-label={`${rating} out of 5 stars`}><span className="stars" style={{ '--rating': `${rating / 5 * 100}%` }}>&#9733;&#9733;&#9733;&#9733;&#9733;</span><small>{rating.toFixed(1)} / 5</small></div><p>{text}</p>
            <div className="who"><div className="av">{n.split(' ').map(part => part[0]).join('')}</div><b>{n}</b></div>
          </article>)}
        </div>)}
      </div>
    </div>
  </div></section>);
}
