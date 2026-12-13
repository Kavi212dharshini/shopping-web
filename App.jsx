
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Services from "./components/Services";
import ProjectFilter from "./components/ProjectFilter";
import Work from "./components/Work";
import Statement from "./components/Statement";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import Stats from"./components/Stats";
import { ThemeProvider } from "./context/ThemeContext";
import FAQ from "./components/FAQ";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import "./App.css";

function App() {
  return (
    <>
    <ThemeProvider>
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Work />
      <ProjectFilter />
      <Statement />
      <Contact />
      <Footer />
      <FAQ />
      <CustomCursor />
      <Team />
      <Testimonials />
      <Stats />
      </ThemeProvider >

      </>
  );
}

export default App;
