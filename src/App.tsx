import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Mission from './components/Mission';
import Objectives from './components/Objectives';
import Programs from './components/Programs';
import Leadership from './components/Leadership';
import Services from './components/Services';
import Impact from './components/Impact';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Volunteer from './components/Volunteer';
import Donate from './components/Donate';
import News from './components/News';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/" element={
          <div className="min-h-screen bg-white">
            <Header />
            <Hero />
            <About />
            <Mission />
            <Objectives />
            <Programs />
            <Impact />
            <Services />
            <Leadership />
            <Gallery />
            <Testimonials />
            <Volunteer />
            <Donate />
            <News />
            <Contact />
            <Footer />
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;