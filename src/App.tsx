import { useEffect } from "react";
import * as AOS from "aos";
import "aos/dist/aos.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { About } from "./components/About";
import { ServicesOfferings } from "./components/ServicesOfferings";
import { MapSection } from "./components/MapSection";
import { ContactHub } from "./components/ContactHub";
import { AudioInteraction } from "./components/AudioInteraction";
import { Footer } from "./components/Footer";
import { LoadingScreen } from "./components/LoadingScreen";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <ThemeProvider>
      <main className="relative bg-white dark:bg-gray-950 transition-colors duration-700">
        <LoadingScreen />
        <AudioInteraction />
        <Navbar />
        <Hero />
        <Stats />
        <About />
        <ServicesOfferings />
        <MapSection />
        <ContactHub />
        <Footer />
      </main>
    </ThemeProvider>
  );
}

export default App;
