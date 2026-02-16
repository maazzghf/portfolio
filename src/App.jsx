import Navbar from "./components/NavBar";
import ParticlesComponent from "./components/particles";
import HomeSection from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import GlowEffect from "./components/GlowEffect";
import BackToTOp from "./components/BackToTop";
import Services from "./components/Services";



function App() {

  return (
    <div className="relative min-h-screen bg-white dark:bg-gray-900 overflow-hidden">
      <GlowEffect />
      <ParticlesComponent id="particles"/>
      <Navbar />
      <main className="pt-20 relative z-10 text-center">
        <HomeSection />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Contact />
        <Footer />
        <BackToTOp />
      </main>
    </div>
  );
}

export default App;
