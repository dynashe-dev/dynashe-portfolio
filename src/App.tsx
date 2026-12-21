import Navbar from "./componets/Navbar";
import Hero from "./componets/Hero";
import Projects from "./componets/Projects";
import About from "./componets/About";
import Approach from "./componets/Approach";
import Skills from "./componets/Technical-Expertise";
import Contact from "./componets/Contact";
import Footer from "./componets/Footer";


function App() {
  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <Navbar />
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Contact />
      <Approach />
      <Footer />
    </main>
  );
}

export default App;
