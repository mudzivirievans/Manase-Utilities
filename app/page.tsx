import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductsGrid from "@/components/ProductsGrid";
import SolarSolutions from "@/components/SolarSolutions";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import WhyChoose from "@/components/WhyChoose";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <main id="main-content" className="relative" role="main">
        <Navbar />
        <div id="home">
          <Hero />
        </div>
      <div id="products">
        <ProductsGrid />
      </div>
      <SolarSolutions />
      <div id="services">
        <Services />
      </div>
      <div id="projects">
        <Projects />
      </div>
      <WhyChoose />
      <Process />
      <FAQ />
      <div id="contact">
        <Contact />
      </div>
      <Footer />
      <Chatbot />
      </main>
    </>
  );
}

