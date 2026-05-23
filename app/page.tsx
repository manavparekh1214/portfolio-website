import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedWork from '@/components/FeaturedWork';
import Services from '@/components/Services';
import Process from '@/components/Process';
import About from '@/components/About';
import TechStack from '@/components/TechStack';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-premium-dark-bg min-h-screen">
      <Navbar />
      <div className="px-6 md:px-12 lg:px-20">
        <Hero />
        <FeaturedWork />
        <Services />
        <Process />
        <About />
        <TechStack />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
