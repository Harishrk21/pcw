import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import Home from './pages/Home';
import About from './pages/About';
import Founder from './pages/Founder';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import MaterialsLabour from './pages/MaterialsLabour';
 import Clients from './pages/Clients';
 import Testimonials from './pages/Testimonials';
 import Blog from './pages/Blog';
  import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';

function App() {
  return (
    <div className="min-h-screen bg-white font-inter">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Preethi Civil Works",
            "foundingDate": "2002",
            "founder": {
              "@type": "Person",
              "name": "Vijay"
            },
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Chennai",
              "addressRegion": "Tamil Nadu",
              "addressCountry": "IN"
            },
            "description": "Premier construction company in Chennai since 2002, specializing in residential and commercial construction, renovation, and civil engineering services.",
            "serviceArea": "Chennai",
            "services": [
              "House & Commercial Building",
              "Renovation & Alteration", 
              "Equipment Rental",
              "Masonry",
              "Roofing",
              "Plumbing",
              "Electrical",
              "Painting"
            ]
          })}
        </script>
      </Helmet>
      
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/founder" element={<Founder />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/materials-labour" element={<MaterialsLabour />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export default App;