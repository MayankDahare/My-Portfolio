
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import "@fontsource/inter";
import Projects from './sections/Projects';
import About from './sections/About';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import Loader from './components/Loader';

function App() {

  return (
    <>
       <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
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
