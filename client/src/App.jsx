import { ThemeProvider } from './hooks/useTheme';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

import Nav from './components/Nav';
import Hero from './components/Hero';
import AuthPanel from './components/AuthPanel';
import AppPanel from './components/AppPanel';
import HowItWorks from './components/HowItWorks';
import About from './components/About';
import Docs from './components/Docs';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <div className="min-h-screen bg-neutral-950 text-white">
            <Nav />

            <main>
              {/* Landing section */}
              <Hero />

              {/* Login / signup */}
              <AuthPanel />

              {/* How FrameForge works */}
              <HowItWorks />


              {/* Main FrameForge interpolation workspace */}
              <AppPanel />

              {/* Supporting information */}
              <About />
              <Docs />
              <Contact />
            </main>

            <Footer />
          </div>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}