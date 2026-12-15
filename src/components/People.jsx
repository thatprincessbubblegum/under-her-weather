import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import Sparkle from './Sparkle';
import Reveal from './Reveal';

const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

/* Member photo; falls back to initials if there's no photo or the file
   can't be found yet. */
function Portrait({ person }) {
  const [failed, setFailed] = useState(false);
  if (person.photo && !failed) {
    return <img src={person.photo} alt={person.name} loading="lazy" onError={() => setFailed(true)} />;
  }
  return (
    <span className="person__mono" aria-hidden="true">
      {initials(person.name)}
    </span>
  );
}

/* Writes a name letter by letter once it scrolls into view. */
function AnimatedName({ name, as: Tag = 'span', className = '', start = 0 }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  let n = 0; // letter counter, so the animation runs across the whole name
  return (
    <Tag ref={ref} className={`aname ${inView ? 'aname--in' : ''} ${className}`} aria-label={name}>
      {name.split(' ').map((word, w) => (
        <span key={w} aria-hidden="true">
          {w > 0 && ' '}
          {/* each word stays together, so names only wrap between words */}
          <span className="aname__word">
            {Array.from(word).map((ch, i) => (
              <span key={i} className="aname__ch" style={{ transitionDelay: `${start + n++ * 45}ms` }}>
                {ch}
              </span>
            ))}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/* variant="cards"   → "Meet the people" on the home page: arched portraits.
   variant="credits" → "About us" on the Text / Video pages: names roll in
                        like the closing credits of a film. */
export default function People({ people, variant = 'cards', heading, intro, id, eyebrow = 'Meet the people' }) {
  if (variant === 'credits') {
    return (
      <section id={id} className="section credits" aria-labelledby={`${id}-heading`}>
        <Reveal className="section__head">
          <p className="eyebrow">
            <Sparkle size={10} /> The team <Sparkle size={10} />
          </p>
          <h2 id={`${id}-heading`} className="section__title">
            {heading}
          </h2>
          {intro && <p className="section__intro">{intro}</p>}
        </Reveal>
        <ol className="credits__list">
          {people.map((p, i) => (
            <li key={i} className="credits__item">
              {p.role && (
                <Reveal as="span" className="credits__role" delay={80}>
                  {p.role}
                </Reveal>
              )}
              <AnimatedName name={p.name} className="credits__name" />
              {i < people.length - 1 && <Sparkle size={12} className="credits__sep" />}
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section id={id} className="section people" aria-labelledby={`${id}-heading`}>
      <Reveal className="section__head">
        <p className="eyebrow">
          <Sparkle size={10} /> {eyebrow} <Sparkle size={10} />
        </p>
        <h2 id={`${id}-heading`} className="section__title">
          {heading}
        </h2>
        {intro && <p className="section__intro">{intro}</p>}
      </Reveal>
      <ul className={`people__grid ${people.length > 4 && people.length % 4 === 0 ? 'people__grid--quad' : ''}`}>
        {people.map((p, i) => (
          <Reveal as="li" key={i} className="person" delay={(i % 5) * 100}>
            <div className="person__arch">
              <Portrait person={p} />
              <Sparkle size={18} className="person__star" />
            </div>
            <AnimatedName as="h3" name={p.name} className="person__name" start={250 + (i % 5) * 100} />
            {p.role && <p className="person__role">{p.role}</p>}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
