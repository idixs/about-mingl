import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Benefits } from './components/Benefits';
import { Process } from './components/Process';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <div className="text-white" style={{ background: 'linear-gradient(180deg, #20aa3e 0%, #2db847 25%, rgba(3,165,136,0.3) 70%, rgba(3,165,136,0) 100%)' }}>
        <Header />
        <Hero />
      </div>
      <Features />
      <Benefits />
      <Process />
      <CTA />
      <Footer />
    </div>
  );
}