import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import PageTransition from './components/PageTransition';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton';
import CybervisionProtocolPage from './pages/CybervisionProtocolPage';
import DashboardPage from './pages/DashboardPage';
import HomePage from './pages/HomePage';
import HardwarePage from './pages/HardwarePage';
import RecognitionPage from './pages/RecognitionPage';

function App() {
  const location = useLocation();

  return (
    <div className="relative min-h-screen overflow-hidden bg-base text-white">
      <ScrollToTop />
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,210,255,0.18),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(179,125,255,0.14),transparent_24%),linear-gradient(180deg,#070b14_0%,#0a1020_100%)]" />
        <div className="absolute inset-0 bg-grid bg-[size:80px_80px] opacity-[0.08]" />
        <div className="absolute left-1/2 top-0 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-cyanBright/10 blur-[140px]" />
      </div>

      <Navbar />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><CybervisionProtocolPage /></PageTransition>} />
          <Route path="/home" element={<PageTransition><HomePage /></PageTransition>} />
          <Route path="/dashboard" element={<PageTransition><DashboardPage /></PageTransition>} />
          <Route path="/hardware" element={<PageTransition><HardwarePage /></PageTransition>} />
          <Route path="/recognition" element={<PageTransition><RecognitionPage /></PageTransition>} />
        </Routes>
      </AnimatePresence>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
