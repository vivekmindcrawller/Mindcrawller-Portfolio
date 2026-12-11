import { useEffect, useState } from 'react';
import { Ii } from './Icon';
const WORDS = ['Websites', 'WordPress Sites', 'Mobile Apps', 'Brands', 'SEO Growth'];
export default function Hero() {
  const [i, setI] = useState(0), [o, setO] = useState(false);
  useEffect(() => {
    let t2; const t = setInterval(() => { setO(true); t2 = setTimeout(() => { setI(x => (x + 1) % WORDS.length); setO(false); }, 350); }, 2600);
    return () => { clearInterval(t); clearTimeout(t2); };
  }, []);
  return (
    <section className="hero" id="home">
      <div className="orb o1" /><div className="orb o2" /><div className="orb o3" /><div className="grid" />
      <div className="wrap hg">
        <div>
          <span className="eyebrow rv">Digital Product &amp; Growth Studio · Now accepting projects</span>
          <h1 className="rv">We build<br /><span className="grad"><span className={'rot' + (o ? ' o' : '')}>{WORDS[i]}</span></span><br />that grow your business.</h1>
          <p className="lead rv">MindCrawller helps ambitious businesses turn ideas into clear digital experiences—from high-performing websites and apps to brand design, marketing and SEO.</p>
          <p className="tag rv">Strategy-led design. Reliable development. Measurable growth.</p>
          <div className="cta rv"><a className="btn p" href="#portfolio">Explore Our Work →</a><a className="btn" href="#contact">Start a Conversation</a></div>
        </div>
        <div className="vis rv">
          <div className="glass card1"><div className="dots"><i /><i /><i /></div>
            <div className="code"><span className="c">// your idea → live product</span><br /><span className="k">const</span> project = {'{'}<br />&nbsp;&nbsp;type: <span className="s">"web + app + brand"</span>,<br />&nbsp;&nbsp;design: <span className="s">"clean &amp; responsive"</span>,<br />&nbsp;&nbsp;stack: [<span className="s">"React"</span>, <span className="s">"Node"</span>, <span className="s">"Python"</span>],<br />&nbsp;&nbsp;status: <span className="s">"shipped ✔"</span><br />{'};'}</div>
            <div className="bars" style={{ height: 90, marginBottom: 0 }}><i /><i /><i /><i /><i /></div></div>
          <div className="glass chip c1"><Ii k="bolt" />Fast &amp; responsive</div>
          <div className="glass chip c2"><Ii k="image" />Design &amp; Marketing</div>
        </div>
      </div>
    </section>);
}
