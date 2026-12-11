import React from 'react';
import Hero from '../components/Hero';
import Ticker from '../components/Ticker';
import WhyMe from '../components/WhyMe';
import Stats from '../components/Stats';
import Technologies from '../components/Technologies';
import Projects from '../components/Projects';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <>
      <div className="divide-y divide-black">
        <Hero />
        <Ticker />
        <WhyMe />
        <Stats />
        <Technologies />
        <Projects />
        <Testimonials />
        <Pricing />
        <Contact />
      </div>
      <section className="w-full overflow-hidden bg-white" aria-hidden="true">
        <img
          src="/assets/footer-landscape.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="block w-full h-auto min-h-[170px] sm:min-h-[240px] md:min-h-[300px] max-h-[520px] object-cover object-center select-none pointer-events-none"
        />
      </section>
    </>
  );
}
