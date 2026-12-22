// Homepage entry point. Import and render your page sections here.

import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import About from "../components/About";
import Services from "../components/Services";
import Consultation from "../components/Consultation";
import Process from "../components/Process";
import Projects from "../components/Projects";
import QuoteForm from "../components/QuoteForm";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import RevealOnScroll from "../components/RevealOnScroll";

export default function Home() {
  return (
    <main id="home">
      <RevealOnScroll />
      <Header />
      <Hero />
      <Features />
      <About />
      <Services />
      <Consultation />
      <Process />
      <Projects />
      <QuoteForm />
      <Testimonials />
      <Footer />
    </main>
  );
}
