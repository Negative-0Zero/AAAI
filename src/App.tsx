import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import Vote from "./pages/Vote";
import Results from "./pages/Results";
import About from "./pages/About";

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: "easeIn" as const,
    },
  },
};

const AnimatedRoute = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit"
    className="min-h-screen"
  >
    {children}
  </motion.div>
);

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <AnimatedRoute>
              <Home />
            </AnimatedRoute>
          }
        />
        <Route
          path="/categories"
          element={
            <AnimatedRoute>
              <Categories />
            </AnimatedRoute>
          }
        />
        <Route
          path="/vote"
          element={
            <AnimatedRoute>
              <Vote />
            </AnimatedRoute>
          }
        />
        <Route
          path="/results"
          element={
            <AnimatedRoute>
              <Results />
            </AnimatedRoute>
          }
        />
        <Route
          path="/about"
          element={
            <AnimatedRoute>
              <About />
            </AnimatedRoute>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
