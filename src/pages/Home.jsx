import About from '../components/About';
import Gallery from '../components/Gallery';
import People from '../components/People';
import { about, gallery, people, aboutUs } from '../content';

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <About about={about} />

      <Gallery gallery={gallery} id="gallery" />

      <People people={people} variant="cards" eyebrow={aboutUs.eyebrow} heading={aboutUs.heading} intro={aboutUs.intro} id="people" />
    </main>
  );
}
