import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import ParticlesBg from "./components/ParticlesBg";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  return (
    <div className="bg-black text-white min-h-screen relative overflow-x-hidden">
      <ParticlesBg />
      <ScrollProgress />
      <CursorGlow />
      <ThemeToggle />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
      
    </div>
  );
}

export default App;