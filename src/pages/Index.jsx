import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Projects from "../components/Projects.jsx";
import Skills from "../components/Skills.jsx";
import Tools from "../components/Tools.jsx";
import Achievements from "../components/Achievements.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
import DesignProcess from "../components/DesignProcess.jsx";
import ExtraActivities from "../components/ExtraActivities.jsx";

const Index = () => {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <DesignProcess />
      <Projects />
      <Skills />
      <Tools />
      <Achievements />
      <ExtraActivities />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
