import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Features from "@/components/Features";
import Products from "@/components/Products";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fff7ea] text-[#3b1f12]">
      <LoadingScreen />
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Features />
      <Products />
      <Gallery />
      <Testimonials />
      <CTA />
      <FAQ />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
}