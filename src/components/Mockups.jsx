import humaeliReference from '../assets/humaeli-app-showcase.png';

const ProjectImage = ({ image, title }) => (
  <img
    className="project-image"
    src={image}
    alt={`${title} project preview`}
    loading="lazy"
    referrerPolicy="no-referrer"
  />
);

const AppShowcase = ({ image, title }) => (
  <img
    className="project-image humaeli-reference"
    src={image || humaeliReference}
    alt={`${title || 'Humaeli'} app showcase`}
    loading="lazy"
  />
);

const MK = {
  app: AppShowcase,
  humaeli: ProjectImage,
  web: ProjectImage,
  'wp-vishal': ProjectImage,
  'wp-nilesh': ProjectImage,
  yoga: ProjectImage,
};

export default MK;
