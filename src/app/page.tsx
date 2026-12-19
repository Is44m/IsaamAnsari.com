import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Toolkit from "@/components/Toolkit";
import Capabilities from "@/components/Capabilities";
import Marquee from "@/components/Marquee";
import Stage from "@/components/Stage";
import Testimonial from "@/components/Testimonial";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Capabilities />
        <Work />
        <Toolkit />
        <Stage />
        <Testimonial />
        <Faq />
      </main>
      <Contact />
    </>
  );
}
