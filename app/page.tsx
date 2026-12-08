import ArtMotion from '@/components/ArtMotion';
import { Apps, Career, Contact, Footer, Header, Hero, Projects, Readme, Stats } from '@/components/sections';

export default function Home() {
  return (
    <>
      <a href="#apps" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-term focus:px-4 focus:py-3 focus:text-ink">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Apps />
        <Projects />
        <Career />
        <Readme />
        <Contact />
      </main>
      <Footer />
      <ArtMotion />
    </>
  );
}
