import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ScrollVideo from "@/components/ScrollVideo";
import DayNight from "@/components/DayNight";
import MenuHighlights from "@/components/MenuHighlights";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <ScrollVideo />
      <DayNight />
      <MenuHighlights />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
