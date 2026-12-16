import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Method from "@/components/sections/Method";
import Insights from "@/components/sections/Insights";
import ContactForm from "@/components/sections/ContactForm";

import { HeroReveal, SectionReveal } from "@/components/MotionPrimitives";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <HeroReveal>
          <Hero />
        </HeroReveal>

        <SectionReveal>
          <About />
        </SectionReveal>

        <SectionReveal>
          <Services />
        </SectionReveal>

        <SectionReveal>
          <Projects />
        </SectionReveal>

        <SectionReveal>
          <Method />
        </SectionReveal>

        <SectionReveal>
          <Insights />
        </SectionReveal>

        <SectionReveal>
          <ContactForm />
        </SectionReveal>
      </main>

      <Footer />
    </>
  );
}