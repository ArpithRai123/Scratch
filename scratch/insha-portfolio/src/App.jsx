import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AboutInsha from './pages/AboutInsha';
import Bandhani from './pages/Bandhani';
import DramaPlayground from './pages/DramaPlayground';
import SustainableBoards from './pages/SustainableBoards';
import Illustrations from './pages/Illustrations';
import ProjectBani from './pages/ProjectBani';
import Prints from './pages/Prints';
import Contact from './pages/Contact';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutInsha />} />
        <Route path="/bandhani" element={<Bandhani />} />
        <Route path="/drama-playground" element={<DramaPlayground />} />
        <Route path="/sustainable-boards" element={<SustainableBoards />} />
        <Route path="/illustrations" element={<Illustrations />} />
        <Route path="/project-bani" element={<ProjectBani />} />
        <Route path="/prints" element={<Prints />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="relative min-h-screen font-sans bg-inshaLight overflow-x-hidden">
        <Navbar />
        <main className="w-full">
           <AnimatedRoutes />
        </main>
      </div>
    </Router>
  );
}

export default App;
