import { useRef, useState } from 'react';
import { SITE } from '../config';
import { Ii } from './Icon';
import WhatsAppIcon from './WhatsAppIcon';

const message = d => `Hello MindCrawller Team,\n\nI would like to discuss a new project. Please find the details below.\n\nName: ${d.n}\nEmail: ${d.e}\nRequested service: ${d.s}\nEstimated budget: ${d.b}\n\nProject overview:\n${d.m}\n\nPlease share the recommended next steps, estimated timeline and quotation.\n\nThank you.`;

export default function Contact() {
  const form = useRef(null);
  const [st, setSt] = useState({ s: 'idle', m: '' });
  const [errors, setErrors] = useState({});
  const data = () => Object.fromEntries(new FormData(form.current));

  function validate(d, only) {
    const next = {};
    if (!d.n?.trim() || d.n.trim().length < 2) next.n = 'Please enter your name.';
    if (!d.e?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.e)) next.e = 'Please enter a valid email address.';
    if (!d.s) next.s = 'Please select a service.';
    if (!d.b) next.b = 'Please select an estimated budget.';
    if (!d.m?.trim() || d.m.trim().length < 10) next.m = 'Please share a few project details.';
    if (only) setErrors(prev => { const updated = { ...prev }; if (next[only]) updated[only] = next[only]; else delete updated[only]; return updated; });
    else setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submit(e) {
    e.preventDefault();
    const d = data();
    if (d.botcheck || !validate(d)) return;
    if (!SITE.formKey) {
      const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent('New project enquiry | ' + d.n)}&body=${encodeURIComponent(message(d))}`;
      setSt({ s: 'ok', m: 'Your email app is opening with the complete enquiry.' });
      window.location.href = mailto;
      return;
    }
    setSt({ s: 'load', m: 'Sending your enquiry securely...' });
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: SITE.formKey, subject: `New project enquiry | ${d.n} | ${d.s}`, from_name: 'MindCrawller Portfolio', replyto: d.e, name: d.n, email: d.e, project_type: d.s, budget: d.b, message: message(d) }) });
      const result = await res.json();
      if (!result.success) throw new Error();
      form.current.reset(); setErrors({}); setSt({ s: 'ok', m: 'Thank you! Your enquiry was sent successfully. We will reply soon.' });
    } catch { setSt({ s: 'err', m: `Message not sent. Please email ${SITE.email} or use WhatsApp.` }); }
  }

  function whatsapp() {
    const d = data();
    if (!validate(d)) return;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message(d))}`, '_blank', 'noopener');
  }

  return (<section><div className="wrap"><div id="contact" className="glass cbox rv">
    <div className="cl"><span className="eyebrow">Let’s talk</span><h2>Let’s build something valuable together.</h2>
      <p style={{ color: 'var(--mut)' }}>Tell us what you are planning. We’ll come back with clear next steps, a practical timeline and an honest estimate.</p>
      <div className="ci">
        <a href={`mailto:${SITE.email}`}><Ii k="mail" />{SITE.email}</a>
        <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp: {SITE.phone}</a>
        <a href={`tel:${SITE.tel}`}><Ii k="tel" />{SITE.phone}</a>
      </div>
    </div>
    <form ref={form} onSubmit={submit} noValidate>
      <div className="row"><label>Your name<input name="n" placeholder="e.g. Priya Sharma" required autoComplete="name" aria-invalid={!!errors.n} aria-describedby={errors.n ? 'err-n' : undefined} onBlur={() => validate(data(), 'n')} />{errors.n && <small id="err-n" className="field-error">{errors.n}</small>}</label><label>Work email<input name="e" type="email" placeholder="you@company.com" required autoComplete="email" aria-invalid={!!errors.e} aria-describedby={errors.e ? 'err-e' : undefined} onBlur={() => validate(data(), 'e')} />{errors.e && <small id="err-e" className="field-error">{errors.e}</small>}</label></div>
      <div className="row"><label>What can we help with?<span className="select-wrap"><select name="s" required defaultValue="" aria-invalid={!!errors.s} onChange={() => validate(data(), 's')}><option value="" disabled>Select a service</option><option>Website Development</option><option>WordPress Development</option><option>Mobile App Development</option><option>UI/UX Design</option><option>Brand &amp; Graphic Design</option><option>Digital Marketing</option><option>SEO</option><option>API / Backend</option><option>Something else</option></select></span>{errors.s && <small className="field-error">{errors.s}</small>}</label>
        <label>Estimated budget<span className="select-wrap"><select name="b" required defaultValue="" aria-invalid={!!errors.b} onChange={() => validate(data(), 'b')}><option value="" disabled>Choose a budget range</option><option>Not sure yet</option><option>Small project</option><option>Medium project</option><option>Large project</option></select></span>{errors.b && <small className="field-error">{errors.b}</small>}</label></div>
      <label>Project overview<textarea name="m" rows="5" placeholder="Tell us about your goals, audience, key features and timeline." required minLength="10" aria-invalid={!!errors.m} onBlur={() => validate(data(), 'm')} />{errors.m && <small className="field-error">{errors.m}</small>}</label>
      <input type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" style={{ display: 'none' }} />
      <div className="row">
        <button className="btn p" type="submit" disabled={st.s === 'load'} style={{ justifyContent: 'center' }}>Send Message &rarr;</button>
        <button className="btn wa2" type="button" onClick={whatsapp} style={{ justifyContent: 'center' }}><WhatsAppIcon />Send on WhatsApp</button>
      </div>
      <p className={'fs ' + st.s} role="status" aria-live="polite">{st.m}</p>
      <p className="form-note">{SITE.formKey ? 'Your enquiry is securely delivered to our team.' : 'Your email app will open with the enquiry ready to send.'}</p>
      {!SITE.formKey && <a className="form-note-link" href={`mailto:${SITE.email}`}>Open email manually</a>}
    </form>
  </div></div></section>);
}
