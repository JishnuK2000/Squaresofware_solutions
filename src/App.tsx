import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import DetailedServices from './components/DetailedServices';
import About from './components/About';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <DetailedServices />
      <About />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
