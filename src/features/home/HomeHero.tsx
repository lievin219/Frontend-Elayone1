import { Icon } from '../../components/WebUI';

type HomeHeroProps = {
  formattedDate: string;
  formattedTime: string;
  welcomeName: string;
  dailyVerse: string;
};

function greeting(hour: number) {
  if (hour < 5) return 'Peace be with you';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

/** Splits "“verse text” — Reference" so the reference can be styled on its own line. */
function splitVerse(verse: string) {
  const [text, reference] = verse.split(/\s+—\s+/);
  return { text: text ?? verse, reference: reference ?? '' };
}

export function HomeHero({ formattedDate, formattedTime, welcomeName, dailyVerse }: HomeHeroProps) {
  const verse = splitVerse(dailyVerse);
  return (
    <header className="home-hero-v2">
      <div className="home-greeting">
        <span className="ely-eyebrow">
          {formattedDate}
          <span className="home-clock" aria-label={`Current time ${formattedTime}`}>{formattedTime}</span>
        </span>
        <h1 className="ely-title">{greeting(new Date().getHours())}, {welcomeName}.</h1>
        <p className="ely-subtitle">Here’s what’s happening in the ministry.</p>
      </div>
      <figure className="home-verse">
        <Icon name="book-outline" size={16} />
        <blockquote>{verse.text}</blockquote>
        {verse.reference && <figcaption>{verse.reference}</figcaption>}
      </figure>
    </header>
  );
}
