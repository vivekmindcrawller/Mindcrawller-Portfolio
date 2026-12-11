import { SITE } from '../config';
import WhatsAppIcon from './WhatsAppIcon';

const BRAND_ICONS = {
  linkedin: <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />,
  facebook: <path d="M13.45 23v-9h3.05l.46-3.48h-3.51V8.3c0-1.01.28-1.7 1.75-1.7h1.87V3.49c-.32-.04-1.43-.14-2.72-.14-2.7 0-4.55 1.65-4.55 4.68v2.49H6.75V14h3.05v9h3.65Z" />,
  instagram: <><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></>,
  whatsapp: <path d="M20.5 3.5A11.86 11.86 0 0 0 12.05 0C5.5 0 .18 5.32.18 11.87c0 2.09.55 4.12 1.59 5.91L.08 24l6.36-1.67a11.86 11.86 0 0 0 5.61 1.42h.01c6.54 0 11.86-5.32 11.86-11.87 0-3.17-1.23-6.15-3.42-8.38Zm-8.45 18.2h-.01a9.85 9.85 0 0 1-5.02-1.38l-.36-.21-3.77.99 1.01-3.68-.23-.38a9.85 9.85 0 1 1 8.38 4.66Zm5.4-7.39c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.22 5.12 4.52.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />,
};

const LINKS = [['linkedin', 'LinkedIn'], ['facebook', 'Facebook'], ['instagram', 'Instagram'], ['whatsapp', 'WhatsApp']];

export default function SocialLinks() {
  return <div className="soc" aria-label="Social links">
    {LINKS.map(([key, label]) => <a className={`social-${key}`} key={key} href={SITE.socials[key]} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
      {key === 'whatsapp' ? <WhatsAppIcon /> : <svg viewBox="0 0 24 24" fill={key === 'instagram' ? 'none' : 'currentColor'} stroke={key === 'instagram' ? 'currentColor' : 'none'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{BRAND_ICONS[key]}</svg>}
    </a>)}
  </div>;
}
