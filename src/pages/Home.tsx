import { Contact } from "lucide-react";
import Experience from "../components/Experience";
import Hero from "../components/Hero";
import TechStack from "../components/TechStack";
import About from "./About";
import Projects from "./Projects";


const Home = () => {
  return (
    <>
      <Hero />
      <TechStack />
      <Projects />
      <About />
      <Experience />
      <Contact />
    </>
  );
};

export default Home;