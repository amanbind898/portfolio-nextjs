import Header from '@/components/Header'
import Hero from '@/components/Hero'

import About from '@/components/About'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import YouTube from '@/components/YouTube'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Preloader from '@/components/Preloader'
import Collaboration from '@/components/Collaboration'

export default function Home() {
  return (
    <>
      <Preloader />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Collaboration />
        <Projects />
        <YouTube />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
