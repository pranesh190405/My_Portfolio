import './index.css';
import './components/components.css';
import CustomCursor from './components/CustomCursor';
import Navbar       from './components/Navbar';
import Hero         from './components/Hero';
import About        from './components/About';
import Experience   from './components/Experience';
import Skills       from './components/Skills';
import Projects     from './components/Projects';
import Achievements from './components/Achievements';
import Contact      from './components/Contact';
import Footer       from './components/Footer';

function App() {
  return (
    <>
      {/* Ambient background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <CustomCursor />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
