import Navbar from "./(Components)/Navbar/page";
import Footer from "./(Components)/Footer/page";

import Home from "./(Components)/Home/page";
import About from "./About/page";
import Skills from "./Skills/page";
import Projects from "./Projects/page";
import Contact from "./Contact/page";
import Education from "./(Components)/Education/page";
export default function Page() {
  return (
    <main className="bg-[#101F27] scroll-smooth">

      <Navbar />

      <Home />

      <About />

      <Skills />

      <Projects />

      <Education />

      <Contact />

      <Footer />

    </main>
  );
}