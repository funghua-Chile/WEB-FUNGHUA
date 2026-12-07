import { AboutSection } from './AboutSection';
import { LocationSection } from './LocationSection';

export { AboutSection, LocationSection };

export function AboutAndLocation({ siteContent, onSelectOffers }) {
  return (
    <>
      <AboutSection siteContent={siteContent} onSelectOffers={onSelectOffers} />
      <LocationSection siteContent={siteContent} />
    </>
  );
}