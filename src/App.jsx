import "./styles/index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NavBar } from "./components/layout/NavBar";
import { Loader } from "./components/layout/Loader";
import { ErrorBoundary } from "./components/layout/ErrorBoundary";
import { useGsapEffects } from "./hooks/useGsapEffects";
import { Banner } from "./components/sections/Banner";

// Shortest time the loader stays up so its animation doesn't flash.
const LOADER_MIN_MS = 1600;

// Below-the-fold sections and the three.js background are split out of the entry bundle.
const importers = {
  NeuralBackground: () => import("./components/layout/NeuralBackground"),
  Skills: () => import("./components/sections/Skills"),
  TechStack: () => import("./components/sections/TechStack"),
  Experience: () => import("./components/sections/Experience"),
  Projects: () => import("./components/sections/Projects"),
  Education: () => import("./components/sections/Education"),
  Contact: () => import("./components/sections/Contact"),
};

// Every module exports its component by name.
const lazyNamed = (name) => lazy(() => importers[name]().then((m) => ({ default: m[name] })));
const { NeuralBackground, Skills, TechStack, Experience, Projects, Education, Contact } =
  Object.fromEntries(Object.keys(importers).map((name) => [name, lazyNamed(name)]));

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch the chunks while the loader plays so the reveal doesn't wait on the network.
    const minDelay = new Promise((resolve) => setTimeout(resolve, LOADER_MIN_MS));
    const chunks = Object.values(importers).map((load) => load().catch(() => {}));
    Promise.all([minDelay, ...chunks]).then(() => setLoading(false));
  }, []);

  useGsapEffects(!loading);

  return (
    <div className="App">
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ position: "fixed", zIndex: 9999, width: "100%", height: "100%" }}
          >
            <Loader />
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="scroll-progress" aria-hidden="true" />
          <ErrorBoundary>
            <Suspense fallback={null}>
              <NeuralBackground />
            </Suspense>
          </ErrorBoundary>
          <NavBar />
          <Banner />
          <ErrorBoundary>
            <Suspense fallback={null}>
              <Skills />
              <TechStack />
              <Experience />
              <Projects />
              <Education />
              <Contact />
            </Suspense>
          </ErrorBoundary>
        </motion.div>
      )}
    </div>
  );
}

export default App;
