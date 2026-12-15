import { useRef } from 'react';
import Reveal from '../components/Reveal';
import Sparkle from '../components/Sparkle';
import People from '../components/People';
import ReadingProgress from '../components/ReadingProgress';
import { story, people, aboutUs } from '../content';

function Figure({ src, caption, credit, wide }) {
  return (
    <Reveal as="figure" className={`fig ${wide ? 'fig--wide' : ''}`}>
      <img src={src} alt={caption || ''} loading="lazy" />
      {(caption || credit) && (
        <figcaption>
          {caption} {credit && <span className="fig__credit">{credit}</span>}
        </figcaption>
      )}
    </Reveal>
  );
}

/* Long-form reading page, laid out like a newspaper feature: headline, dek,
   byline, then a single calm column of text with pictures, pull quotes and
   chapter headings. Only a soft fade as things come into view. */
export default function TextPage() {
  const articleRef = useRef(null);
  let firstParagraph = true;

  return (
    <main id="main" tabIndex={-1}>
      <ReadingProgress targetRef={articleRef} />
      <article ref={articleRef} className="sheet sheet--paper story">
        <header className="story__head">
          <p className="story__kicker">{story.kicker}</p>
          <h2 className="story__title">{story.title}</h2>
          <p className="story__dek">{story.dek}</p>
          <p className="story__byline">
            <span>{story.byline}</span>
            <span className="story__date">{story.date}</span>
          </p>
        </header>

        {story.hero && <Figure {...story.hero} wide />}

        <div className="story__body">
          {story.blocks.map((b, i) => {
            switch (b.type) {
              case 'h':
                return (
                  <Reveal as="h3" key={i} className="story__h">
                    {b.text}
                  </Reveal>
                );
              case 'quote':
                return (
                  <Reveal as="blockquote" key={i} className="story__quote">
                    <p>“{b.text}”</p>
                    {b.by && <cite>— {b.by}</cite>}
                  </Reveal>
                );
              case 'figure':
                return <Figure key={i} {...b} />;
              case 'note':
                return (
                  <Reveal as="aside" key={i} className="story__note">
                    <Sparkle size={12} /> <p>{b.text}</p>
                  </Reveal>
                );
              case 'break':
                return (
                  <div key={i} className="story__break" role="separator" aria-hidden="true">
                    <Sparkle size={10} /> <Sparkle size={14} /> <Sparkle size={10} />
                  </div>
                );
              default: {
                const lead = firstParagraph;
                firstParagraph = false;
                return (
                  <Reveal as="p" key={i} className={`story__p ${lead ? 'story__p--lead' : ''}`}>
                    {b.text}
                  </Reveal>
                );
              }
            }
          })}
          <p className="story__end" aria-hidden="true">
            <Sparkle size={14} />
          </p>
        </div>
      </article>

      <People people={people} variant="cards" eyebrow={aboutUs.eyebrow} heading={aboutUs.heading} intro={aboutUs.intro} id="people" />
    </main>
  );
}
