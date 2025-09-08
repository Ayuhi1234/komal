import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { VisitorRequestForm } from './components/VisitorRequestForm';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <HeroSection />
        
        <section id="request-form" className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Schedule Your Visit
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Complete the form below to request a meeting with one of our team members. 
                Provide the employee's ID and email address for direct communication.
              </p>
            </div>
            
            <VisitorRequestForm />
          </div>
        </section>
      </main>
      
      <Footer />
      <ScrollToTop />
    </div>
  );
}