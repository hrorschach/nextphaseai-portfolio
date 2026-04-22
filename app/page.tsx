import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedProject from "./components/FeaturedProject";
import PerformanceStats from "./components/PerformanceStats";
import Projects from "./components/Projects";
import BrandPhilosophy from "./components/BrandPhilosophy";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-brand-dark">
      <Navbar />
      <Hero />
      <FeaturedProject />
      <PerformanceStats />
      <Projects />
      <BrandPhilosophy />
      <Contact />
      <Footer />
    </main>
  );
}
