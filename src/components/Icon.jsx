import { IC } from '../icons';
export default function Icon({ k }) {
  return <svg className="si" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: IC[k] }} />;
}
export const Ii = ({ k }) => <i data-i={k}><Icon k={k} /></i>;
