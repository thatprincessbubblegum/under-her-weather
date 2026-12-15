import { useState } from 'react';
import Reveal from '../components/Reveal';
import People from '../components/People';
import VideoPlayer from '../components/VideoPlayer';
import { podcastPage, people, aboutUs } from '../content';

/* Podcast page: the usual title + intro, then the "studio" — a grid-paper
   panel with a microphone on each side and the YouTube episode in the middle.
   With more than one episode, a list underneath lets you pick one.
   An episode with hidden: true in content.js is left off the page. */
export default function PodcastPage() {
  const episodes = podcastPage.episodes.filter((e) => !e.hidden);
  const [index, setIndex] = useState(0);
  const ep = episodes[index] || {};

  return (
    <main id="main" tabIndex={-1}>
      <article className="sheet sheet--night story story--video">
        <header className="story__head">
          <p className="story__kicker">{podcastPage.kicker}</p>
          <h2 className="story__title">{podcastPage.title}</h2>
          {podcastPage.dek && <p className="story__dek">{podcastPage.dek}</p>}
        </header>

        {podcastPage.intro && (
          <div className="story__body">
            <Reveal as="p" className="story__p story__p--lead">
              {podcastPage.intro}
            </Reveal>
          </div>
        )}

        {episodes.length > 0 && (
          <Reveal as="section" className="pod" aria-label="Podcast player">
            <div className="pod__stage">
              <img className="pod__mic pod__mic--left" src={podcastPage.mic} alt="" aria-hidden="true" />
              <div className="pod__center">
                <VideoPlayer key={index} video={{ youtube: ep.youtube, title: ep.title }} />
              </div>
              <img className="pod__mic pod__mic--right" src={podcastPage.mic} alt="" aria-hidden="true" />
            </div>

            {ep.description && <p className="pod__desc">{ep.description}</p>}

            {episodes.length > 1 && (
              <ol className="pod__list">
                {episodes.map((e, i) => (
                  <li key={e.title + i}>
                    <button
                      type="button"
                      className={`pod__item ${i === index ? 'is-current' : ''}`}
                      onClick={() => setIndex(i)}
                      aria-current={i === index ? 'true' : undefined}
                    >
                      <span className="pod__item-num">{String(i + 1).padStart(2, '0')}</span>
                      <span className="pod__item-title">{e.title}</span>
                      {!e.youtube && <span className="pod__item-soon">Soon</span>}
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </Reveal>
        )}
      </article>

      <People people={people} variant="cards" eyebrow={aboutUs.eyebrow} heading={aboutUs.heading} intro={aboutUs.intro} id="people" />
    </main>
  );
}
