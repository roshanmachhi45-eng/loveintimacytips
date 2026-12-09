import { Suspense, lazy, useEffect } from 'react';
import {
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';


const Home = lazy(
  () => import('./pages/Home')
);


const About = lazy(
  () => import('./pages/About')
);


const Contact = lazy(
  () => import('./pages/Contact')
);


const PrivacyPolicy = lazy(
  () => import('./pages/PrivacyPolicy')
);


const Disclaimer = lazy(
  () => import('./pages/Disclaimer')
);


const Terms = lazy(
  () => import('./pages/Terms')
);


// BLOG LISTING
const Blog = lazy(
  () => import('./pages/Blog')
);


// BLOG ARTICLE
const BlogDetail = lazy(
  () => import('./pages/BlogDetail')
);


// COSMIC TAROT
const CosmicTarot = lazy(
  () => import('./pages/CosmicTarot')
);

// LOVE MAGIC EYE
// NEW INTERACTIVE TOOLS
const SituationshipQuiz = lazy(
  () => import('./pages/tools/SituationshipQuiz')
);
const LoveMagicEye = lazy(
  () => import('./components/LoveMagicEye')
);


function PageLoader() {
  return (
    <div className="flex items-center justify-center py-20">
      <div
        className="
          h-8
          w-8
          rounded-full
          border-2
          border-rose-200
          border-t-rose-500
          animate-spin
        "
      />
    </div>
  );
}
function ToolRoute({
  tool,
}: {
  tool: 'love-calculator' | 'cosmic-tarot';
}) {
  useEffect(() => {
    const eventName =
      tool === 'love-calculator'
        ? 'loveons:open-calculator'
        : 'loveons:open-cosmic-tarot';

    const timer = window.setTimeout(() => {
      window.dispatchEvent(new Event(eventName));
    }, 50);

    return () => window.clearTimeout(timer);
  }, [tool]);

  return <Home />;
}

export default function App() {
  return (
    <div className="min-h-screen pb-10">

      <Navbar />

      <main className="pt-20 px-4">

        <Suspense fallback={<PageLoader />}>

          <Routes>

            {/* HOME */}

            <Route
              path="/"
              element={<Home />}
            />
<Route
  path="/tools/love-calculator"
  element={<ToolRoute tool="love-calculator" />}
/>

<Route
  path="/tools/tarot"
  element={<ToolRoute tool="cosmic-tarot" />}
/>

            {/* EXISTING PAGES */}

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

            <Route
              path="/privacy-policy"
              element={<PrivacyPolicy />}
            />

            <Route
              path="/disclaimer"
              element={<Disclaimer />}
            />

            {/* TERMS & CONDITIONS */}

            <Route
              path="/terms"
              element={<Terms />}
            />

            {/* COSMIC TAROT */}

            <Route
              path="/cosmic-tarot"
              element={<CosmicTarot />}
            />

            {/* LOVE MAGIC EYE */}
                        {/* LOVE MAGIC EYE (REDIRECT TO /tools/lover-astro-card) */}
            <Route
              path="/lover-astro-card"
              element={<Navigate to="/tools/lover-astro-card" replace />}
            />
            <Route
              path="/tools/lover-astro-card"
              element={<LoveMagicEye />}
            />

            {/* INTERACTIVE RELATIONSHIP QUIZZES & TOOLS */}
            <Route
              path="/tools/situationship-quiz"
              element={<SituationshipQuiz />}
            />
            {/* =========================================
                BLOG LISTING

                /blog
                /blog?category=Communication
                ========================================= */}

            <Route
              path="/blog"
              element={<Blog />}
            />


            {/* BLOG ARTICLE */}

            <Route
              path="/blog/:slug"
              element={<BlogDetail />}
            />


            {/* SAFETY FALLBACK */}

            <Route
              path="*"
              element={
                <Navigate
                  to="/"
                  replace
                />
              }
            />

          </Routes>

        </Suspense>

      </main>


      <Footer />

    </div>
  );
}

