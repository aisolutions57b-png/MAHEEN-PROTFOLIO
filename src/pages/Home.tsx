import Navbar from '@/components/Navbar';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Skills from '@/sections/Skills';
import TechStack from '@/sections/TechStack';
import Projects from '@/sections/Projects';
import Process from '@/sections/Process';
import Certification from '@/sections/Certification';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#080810] text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <TechStack />
        <Projects />
        <Process />
        <Certification />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
