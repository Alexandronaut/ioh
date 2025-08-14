import React from "react";
import "./App.css";
import { BrowserRouter } from "react-router-dom";

// Import context
import { LanguageProvider } from './context/LanguageContext';

// Import components
import Header from './components/Header';
import Hero from './components/Hero';
import Programs from './components/Programs';
import About from './components/About';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Import Toaster for notifications
import { Toaster } from './components/ui/toaster';

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <div className="App">
          <Header />
          <main>
            <Hero />
            <Programs />
            <About />
            <Testimonials />
            <FAQ />
            <Contact />
          </main>
          <Footer />
          <Toaster />
        </div>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;