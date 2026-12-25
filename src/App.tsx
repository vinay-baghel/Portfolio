
import { Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Navbar />

      <ScrollToTop />

      <main className="min-h-screen w-full pt-[76px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />

          {/* 404 Page */}
          <Route
            path="*"
            element={
              <div className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-5 text-center transition-colors duration-300 dark:bg-[#08080c]">
                <h1 className="text-5xl font-bold text-gray-900 dark:text-white">
                  404
                </h1>

                <p className="mt-3 text-gray-600 dark:text-gray-400">
                  Page not found
                </p>

                <Link
                  to="/"
                  className="mt-6 rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-500"
                >
                  Back to Home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
