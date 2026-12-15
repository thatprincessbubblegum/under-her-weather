import Reveal from '../components/Reveal';
import People from '../components/People';
import VideoPlayer from '../components/VideoPlayer';
import { videoPage, people, aboutUs } from '../content';

/* Same reading flow as the Text page, built around videos.
   Each video gets its own section: number, title, player and description.
   A video with hidden: true in content.js is left off the page. */
export default function VideoPage() {
  const videos = videoPage.videos.filter((v) => !v.hidden);

  return (
    <main id="main" tabIndex={-1}>
      <article className="sheet sheet--night story story--video">
        <header className="story__head">
          <p className="story__kicker">{videoPage.kicker}</p>
          <h2 className="story__title">{videoPage.title}</h2>
          {videoPage.dek && <p className="story__dek">{videoPage.dek}</p>}
        </header>

        {videoPage.intro && (
          <div className="story__body">
            <Reveal as="p" className="story__p story__p--lead">
              {videoPage.intro}
            </Reveal>
          </div>
        )}

        <div className="vid__sections">
          {videos.map((v, i) => (
            <Reveal as="section" key={v.title + i} className="vid vid--main" aria-label={v.title}>
              <div className="vid__head">
                <span className="vid__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="vid__title">{v.title}</h3>
              </div>
              <VideoPlayer video={v} />
              {v.description && (
                <div className="vid__text">
                  <p>{v.description}</p>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </article>

      <People people={people} variant="cards" eyebrow={aboutUs.eyebrow} heading={aboutUs.heading} intro={aboutUs.intro} id="people" />
    </main>
  );
}
