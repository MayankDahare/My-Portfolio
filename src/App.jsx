
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import "@fontsource/inter";
import Projects from './sections/Projects';
import About from './sections/About';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import Loader from './components/Loader';
import Cursor from './components/Cursor';

function App() {

  return (
    <>
      <Cursor />
       <div className="min-h-screen bg-black font-sans text-white selection:bg-green-500/30 selection:text-green-200">
        <Loader />
      <Navbar />
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Contact />
      <Footer />
    </div>
    </>
  )
}

export default App
