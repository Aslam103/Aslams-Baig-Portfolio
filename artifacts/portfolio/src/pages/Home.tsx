import { useState } from "react";
import { Cursor } from "@/components/fx/Cursor";
import { useReveal } from "@/components/fx/useReveal";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Story } from "@/components/site/Story";
import { Now } from "@/components/site/Now";
import { FieldMap } from "@/components/site/FieldMap";
import { CaseStudies } from "@/components/site/CaseStudies";
import { Tools } from "@/components/site/Tools";
import { Teaching } from "@/components/site/Teaching";
import { Ideas } from "@/components/site/Ideas";
import { Experience } from "@/components/site/Experience";
import { Library } from "@/components/site/Library";
import { Testimonials } from "@/components/site/Testimonials";
import { Assistant } from "@/components/site/Assistant";
import { Contact, Footer } from "@/components/site/Contact";
import type { FieldId } from "@/data/fields";

export default function Home() {
  // Shared so that a word chosen in the hero opens the map on that field.
  const [field, setField] = useState<FieldId | null>(null);

  useReveal();

  return (
    <>
      <Cursor />
      <Header />
      <main id="main">
        <Hero onSelect={setField} />
        <Story />
        <Now />
        <FieldMap selected={field} onSelect={setField} />
        <CaseStudies />
        <Tools />
        <Teaching />
        <Ideas />
        <Experience />
        <Library />
        <Testimonials />
        <Assistant />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
