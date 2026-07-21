import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { MenuPreview } from "@/components/sections/MenuPreview";
import { Chef } from "@/components/sections/Chef";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { ReservationCTA } from "@/components/sections/ReservationCTA";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";

/**
 * Home page — single-page composition of every section.
 *
 * Section order is the editorial flow a first-time visitor expects:
 * story → food → menu → people → atmosphere → proof → action → help → visit.
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <SignatureDishes />
        <MenuPreview />
        <Chef />
        <Gallery />
        <Testimonials />
        <ReservationCTA />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
