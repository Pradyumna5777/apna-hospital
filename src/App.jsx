import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Timings from './components/Timings';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Gallery from './components/Gallery';

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Timings />
                <Gallery /> {/* <-- Add here */}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}