import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { Toaster } from "sonner";
import { Layout } from "./components/Layout.tsx";
import App from "./App.tsx";
import "./styles/globals.css";

const Experiments = lazy(() => import("./pages/Experiments.tsx"));
const CarromGame = lazy(() => import("./pages/CarromGame.tsx"));
const MarbleSolitaire = lazy(() => import("./pages/MarbleSolitaire.tsx"));
const Terminal = lazy(() => import("./pages/Terminal.tsx"));
const LetterRain = import.meta.env.DEV
  ? lazy(() => import("./pages/LetterRain.tsx"))
  : null;
const Playground = import.meta.env.DEV
  ? lazy(() => import("./pages/Playground.tsx"))
  : null;
const Projects = lazy(() => import("./pages/Projects.tsx"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));

// Lazy pages usually load in a split second: show an empty screen on the Layout's
// themed background rather than a flash of loading text.
const LazyFallback = () => <div className="min-h-screen" aria-busy="true" />;

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Toaster position="top-center" richColors />
    <Layout>
      <Routes>
        <Route path="/" element={<App />} />
        <Route
          path="/work"
          element={
            <Suspense fallback={<LazyFallback />}>
              <Projects />
            </Suspense>
          }
        />
        <Route
          path="/work/:id"
          element={
            <Suspense fallback={<LazyFallback />}>
              <ProjectDetail />
            </Suspense>
          }
        />
        <Route
          path="/experiments"
          element={
            <Suspense fallback={<LazyFallback />}>
              <Experiments />
            </Suspense>
          }
        />
        <Route
          path="/experiments/carroms"
          element={
            <Suspense fallback={<LazyFallback />}>
              <CarromGame />
            </Suspense>
          }
        />
        <Route
          path="/experiments/terminal"
          element={
            <Suspense fallback={<LazyFallback />}>
              <Terminal />
            </Suspense>
          }
        />
        {Playground && LetterRain && (
          <>
          <Route
            path="/playground"
            element={
              <Suspense fallback={<LazyFallback />}>
                <Playground />
              </Suspense>
            }
          />
          <Route
            path="/playground/letter-rain"
            element={
              <Suspense fallback={<LazyFallback />}>
                <LetterRain />
              </Suspense>
            }
          />
          </>
        )}
        <Route
          path="/contact"
          element={
            <Suspense fallback={<LazyFallback />}>
              <Contact />
            </Suspense>
          }
        />
        <Route
          path="/experiments/marble-solitaire"
          element={
            <Suspense fallback={<LazyFallback />}>
              <MarbleSolitaire />
            </Suspense>
          }
        />
      </Routes>
    </Layout>
  </BrowserRouter>
);
