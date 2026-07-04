import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Featured from "./components/Featured";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="overflow-x-hidden bg-[#FFF8FA]">
      <Navbar />
      <Hero />
      <About />
      <Featured />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}