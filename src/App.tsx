import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import Navigation from './components/Navigation';
import ChatAssistant from './components/ChatAssistant';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Theory from './pages/Theory';
import Buildings from './pages/Buildings';
import ProjectDetail from './pages/ProjectDetail';
import Urban from './pages/Urban';
import Contact from './pages/Contact';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-stone z-[200] origin-left"
      style={{ scaleX }}
    />
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/theory" element={<Theory />} />
        <Route path="/buildings" element={<Buildings />} />
        <Route path="/project/:projectId" element={<ProjectDetail />} />
        <Route path="/urban" element={<Urban />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-paper font-sans text-ink overflow-x-hidden selection:bg-ink selection:text-paper">
        <ScrollProgress />
        <Navigation />
        <div className="pt-0">
          <AnimatedRoutes />
        </div>
        <Footer />
        <ChatAssistant />
      </div>
    </Router>
  );
}


