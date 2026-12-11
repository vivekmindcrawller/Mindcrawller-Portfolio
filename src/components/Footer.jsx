import { SITE } from '../config';
import { Ii } from './Icon';
import SocialLinks from './SocialLinks';
import WhatsAppIcon from './WhatsAppIcon';

const ext = { target: '_blank', rel: 'noopener noreferrer' };

export default function Footer() {
  return (<footer style={{ padding: '64px 0 28px' }}><div className="wrap">
    <div className="fg f4">
      <div><a href="#home" className="brand" role="img" aria-label="MindCrawller Global" />
        <p>Websites, apps, brand systems and growth support—delivered with thoughtful design, reliable technology and clear communication.</p>
        <SocialLinks /></div>
      <div><h4>Quick Links</h4><a href="#services">Services</a><a href="#portfolio">Work</a><a href="#stack">Tools</a><a href="#process">Process</a><a href="#testimonials">Reviews</a><a href="#contact">Contact</a></div>
      <div><h4>Featured Work</h4><a href="https://play.google.com/store/apps/details?id=com.mindcrawller.humaeli" {...ext}>Humaeli Android App</a><a href="https://apps.apple.com/in/app/humaeli/id6796962978" {...ext}>Humaeli iOS App</a><a href="https://humaeli.com/" {...ext}>Humaeli Website</a><a href="https://mdp.mediconeckt.com/" {...ext}>Mediconeckt</a><a href="https://drvishalyadav.com/" {...ext}>Dr. Vishal Yadav</a><a href="https://drnileshjaiswal.com/" {...ext}>Dr. Nilesh Jaiswal</a><a href="https://yogatherapist.mediconeckt.com/" {...ext}>Yoga Therapist</a></div>
      <div><h4>Get in Touch</h4>
        <a className="ci2" href={`mailto:${SITE.email}`}><Ii k="mail" />{SITE.email}</a>
        <a className="ci2" href={`tel:${SITE.tel}`}><Ii k="tel" />{SITE.phone}</a>
        <a className="ci2" href={`https://wa.me/${SITE.whatsapp}`} {...ext}><WhatsAppIcon />WhatsApp us</a>
        <p style={{ marginTop: 6 }}>{SITE.address}</p></div>
    </div>
    <div className="copy"><span>&copy; {new Date().getFullYear()} MindCrawller Global Private Limited. All rights reserved.</span>
      <span className="legal"><a href="https://mindcrawller.com/privacy-policy/" {...ext}>Privacy Policy</a><a href="https://mindcrawller.com/" {...ext}>Main Website</a><a href="https://humaeli.com/" {...ext}>Humaeli</a></span></div>
  </div></footer>);
}
