import { Header } from '../components/Header';
import { FAQ } from '../components/FAQ';
import { Footer } from '../components/Footer';

export function FAQPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <FAQ />
      <Footer />
    </div>
  );
}
