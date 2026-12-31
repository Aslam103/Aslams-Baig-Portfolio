import { Cursor } from "@/components/fx/Cursor";
import { useReveal } from "@/components/fx/useReveal";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Now } from "@/components/site/Now";
import { CaseStudies } from "@/components/site/CaseStudies";
import { Tools } from "@/components/site/Tools";
import { Teaching } from "@/components/site/Teaching";
import { Ideas } from "@/components/site/Ideas";
import { Experience } from "@/components/site/Experience";
import { Library } from "@/components/site/Library";
import { Testimonials } from "@/components/site/Testimonials";
import { Assistant } from "@/components/site/Assistant";
import { CornerChannels } from "@/components/site/ChannelCoins";
import { Websites } from "@/components/site/Websites";
import { Contact, Footer } from "@/components/site/Contact";

export default function Home() {
  useReveal();

  return (
    <>
      <Cursor />
      <Header />
      <main id="main">
        <Hero />
        <Now />
        <Experience />
        <CaseStudies />
        <Tools />
        <Teaching />
        <Ideas />
        <Library />
        <Testimonials />
        <Websites />
        <Contact />
      </main>
      <CornerChannels />
      <Assistant />
      <Footer />
    </>
  );
}
