import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  Eye,
  Heart,
  HeartHandshake,
  Sparkles,
  X,
} from 'lucide-react';
import InputCard from '../components/InputCard';
import ResultsDisplay from '../components/ResultsDisplay';
import BlogSection from '../components/BlogSection';
import CosmicTarot from './CosmicTarot';
import Seo from '../components/Seo';

import {
  generateRecommendations,
  type RecommendationResult,
} from '../lib/recommendations';

interface Person {
  name: string;
  gender: string;
  avatar: string;
  age: string;
  height: string;
}

const initialPerson: Person = {
  name: '',
  gender: '',
  avatar: '',
  age: '',
  height: '',
};

type ActiveTool = 'love-calculator' | 'cosmic-tarot' | null;

export default function Home() {
  const [person1, setPerson1] = useState<Person>({
    ...initialPerson,
  });

  const [person2, setPerson2] = useState<Person>({
    ...initialPerson,
  });

  const [experience, setExperience] = useState('');
  const [loading, setLoading] = useState(false);

  const [result, setResult] =
    useState<RecommendationResult | null>(null);

  const [validationError, setValidationError] =
    useState('');
  const [showCalculatorHelp, setShowCalculatorHelp] =
  useState(false);

  /*
   * IMPORTANT:
   * Home page initially shows ONLY the cards.
   *
   * Clicking a card changes activeTool and then
   * the corresponding tool is rendered below.
   */

  const [activeTool, setActiveTool] =
  useState<ActiveTool>(() => {
    const path = window.location.pathname;

    if (path === '/tools/love-calculator') {
      return 'love-calculator';
    }

    if (path === '/tools/tarot') {
      return 'cosmic-tarot';
    }

    return null;
  });

  const navigate = useNavigate();
  const isStandaloneToolRoute =
  window.location.pathname === '/tools/love-calculator' ||
  window.location.pathname === '/tools/tarot';
  
  // =====================================================
  // NAVBAR → LOVE CALCULATOR
  // =====================================================

  useEffect(() => {
    const handleOpenCalculator = () => {
      setActiveTool('love-calculator');

      if (new URLSearchParams(window.location.search).has('score')) {
        return;
      }

      setResult(null);
      setValidationError('');

      window.setTimeout(() => {
        document
          .getElementById('calculator')
          ?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
      }, 50);
    };

    const handleOpenCosmicTarot = () => {
      setActiveTool('cosmic-tarot');

      window.setTimeout(() => {
        document
          .getElementById('cosmic-tarot')
          ?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
      }, 100);
    };

    window.addEventListener(
      'loveons:open-calculator',
      handleOpenCalculator
    );

    window.addEventListener(
      'loveons:open-cosmic-tarot',
      handleOpenCosmicTarot
    );

    return () => {
      window.removeEventListener(
        'loveons:open-calculator',
        handleOpenCalculator
      );

      window.removeEventListener(
        'loveons:open-cosmic-tarot',
        handleOpenCosmicTarot
      );
    };
  }, []);

  useEffect(() => {
    const sharedParams = new URLSearchParams(window.location.search);
    const sharedScore = Number(sharedParams.get('score'));
    const sharedName = sharedParams.get('name');
    const sharedPartner = sharedParams.get('partner');
    const sharedSummary = sharedParams.get('summary');

    if (!Number.isFinite(sharedScore) || !sharedName || !sharedPartner || !sharedSummary) {
      return;
    }

    setPerson1((previous) => ({ ...previous, name: sharedName }));
    setPerson2((previous) => ({ ...previous, name: sharedPartner }));
    setResult({
      score: Math.max(0, Math.min(100, Math.round(sharedScore))),
      summary: sharedSummary,
      tips: [],
      activities: [],
      images: [],
    });
    setActiveTool('love-calculator');
  }, []);

  // =====================================================
  // UPDATE PERSON 1
  // =====================================================

  const updatePerson1 = (
    field: string,
    value: string
  ) => {
    setValidationError('');

    setPerson1((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'gender'
        ? { avatar: '' }
        : {}),
    }));
  };

  // =====================================================
  // UPDATE PERSON 2
  // =====================================================

  const updatePerson2 = (
    field: string,
    value: string
  ) => {
    setValidationError('');

    setPerson2((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'gender'
        ? { avatar: '' }
        : {}),
    }));
  };

  // =====================================================
  // LOVE CALCULATOR
  // =====================================================

  const handleGenerate = () => {
    setValidationError('');

    const person1Name = person1.name.trim();
    const person2Name = person2.name.trim();

    const person1Age = Number(person1.age);
    const person2Age = Number(person2.age);

    if (!person1Name) {
      setValidationError(
        'Please enter your name.'
      );
      return;
    }

    if (!person1.gender) {
      setValidationError(
        'Please select your gender.'
      );
      return;
    }

    if (!person1.age) {
      setValidationError(
        'Please enter your age.'
      );
      return;
    }

    if (
      !Number.isInteger(person1Age) ||
      person1Age < 18 ||
      person1Age > 99
    ) {
      setValidationError(
        'Your age must be between 18 and 99.'
      );
      return;
    }

    if (!person2Name) {
      setValidationError(
        "Please enter your partner's name."
      );
      return;
    }

    if (!person2.gender) {
      setValidationError(
        "Please select your partner's gender."
      );
      return;
    }

    if (!person2.age) {
      setValidationError(
        "Please enter your partner's age."
      );
      return;
    }

    if (
      !Number.isInteger(person2Age) ||
      person2Age < 18 ||
      person2Age > 99
    ) {
      setValidationError(
        "Your partner's age must be between 18 and 99."
      );
      return;
    }

    if (!experience) {
      setValidationError(
        'Please select your experience level.'
      );
      return;
    }

    setLoading(true);
    setResult(null);

    window.setTimeout(() => {
      const data = {
        p1Gender: person1.gender,
        p1Avatar: person1.avatar,

        p1Age: person1.age
          ? parseInt(person1.age, 10)
          : null,

        p2Gender: person2.gender,
        p2Avatar: person2.avatar,

        p2Age: person2.age
          ? parseInt(person2.age, 10)
          : null,

        experience,
      };

      const recommendation =
        generateRecommendations(data);

      setResult(recommendation);
      setLoading(false);

      window.setTimeout(() => {
        document
          .getElementById('results')
          ?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
      }, 100);
    }, 1400);
  };

  // =====================================================
  // RESET LOVE CALCULATOR
  // =====================================================

  const handleReset = () => {
    setResult(null);
    setValidationError('');

    setPerson1({
      ...initialPerson,
    });

    setPerson2({
      ...initialPerson,
    });

    setExperience('');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // =====================================================
  // OPEN LOVE CALCULATOR
  // =====================================================

  const openLoveCalculator = () => {
    setActiveTool('love-calculator');

    setResult(null);
    setValidationError('');

    window.setTimeout(() => {
      document
        .getElementById('calculator')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
    }, 50);
  };

  // =====================================================
  // OPEN COSMIC LOVE TAROT
  // =====================================================

  const openCosmicTarot = () => {
    setActiveTool('cosmic-tarot');

    setResult(null);
    setValidationError('');

    window.setTimeout(() => {
      document
        .getElementById('cosmic-tarot')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
    }, 50);
  };

  // =====================================================
  // OPEN LOVE MAGIC EYE
  // =====================================================

  const openLoveMagicEye = () => {
  navigate('/lover-astro-card');
};

  // =====================================================
  // CLOSE LOVE CALCULATOR
  // =====================================================

const closeCalculator = () => {
  if (loading) return;

  setActiveTool(null);
  setResult(null);
  setValidationError('');

  if (window.location.pathname === '/tools/love-calculator') {
    navigate('/');
    return;
  }

  const raw = sessionStorage.getItem(
    'loveons:tool-return'
  );

    if (raw) {
      try {
        const data = JSON.parse(raw);

        if (data.path?.startsWith('/blog/')) {
          navigate(data.path);
          return;
        }
      } catch {
        // Ignore invalid saved data
      }
    }

    window.setTimeout(() => {
      document
        .getElementById('tools')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
    }, 50);
  };

  // =====================================================
  // CLOSE COSMIC LOVE TAROT
  // =====================================================

const closeCosmicTarot = () => {
  setActiveTool(null);

  if (window.location.pathname === '/tools/tarot') {
    navigate('/');
    return;
  }

  const raw = sessionStorage.getItem(
    'loveons:tool-return'
  );

    if (raw) {
      try {
        const data = JSON.parse(raw);

        if (data.path?.startsWith('/blog/')) {
          navigate(data.path);
          return;
        }
      } catch {
        // Ignore invalid saved data
      }
    }

    window.setTimeout(() => {
      document
        .getElementById('tools')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
    }, 50);
  };

  return (
<>
  {!isStandaloneToolRoute && (
    <Seo
      title="Loveons — Build Authentic Connections Beyond the Screen"
      description="Tired of endless swiping? Move away from algorithms and discover real-world screen-free love with our actionable guides off-app dating strategies and psychological insights."
      path="/"
    />
  )}
  {!isStandaloneToolRoute && (
    <> 

      <div className="flex flex-col">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="order-2 relative overflow-hidden px-4 pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-8 lg:order-1 lg:px-8 lg:pb-16">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute left-[-180px] top-20 h-80 w-80 rounded-full bg-pink-200/40 blur-3xl" />

          <div className="absolute right-[-160px] top-0 h-96 w-96 rounded-full bg-purple-200/30 blur-3xl" />

          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-rose-100/40 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl">

          <div className="overflow-hidden rounded-[2rem] border border-white/80 bg-white/70 shadow-[0_20px_70px_rgba(236,72,153,0.12)] backdrop-blur-xl sm:rounded-[2.5rem]">

            <div className="grid items-stretch lg:grid-cols-2">

              {/* HERO TEXT */}

              <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 xl:px-16 bg-[url('/images/heart-bg.webp')] bg-no-repeat bg-cover bg-center">

                <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-rose-100 bg-white/80 px-3.5 py-2 text-xs font-semibold text-rose-500 shadow-sm">

                  <Sparkles className="h-3.5 w-3.5" />

                  Better relationships start here

                </div>

<h1 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem] xl:text-[4rem]">
  <span className="block text-purple-600">Build</span>{" "}
  <span className="block text-purple-600">Authentic</span>{" "}
  <span className="mt-1 block text-rose-500 lg:bg-gradient-to-r lg:from-rose-500 lg:via-pink-500 lg:to-purple-500 lg:bg-clip-text lg:text-transparent">
    Connections Beyond the Screen
  </span>
</h1>

                <p className="mt-5 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
                  Tired of endless swiping? Move away from algorithms and discover real-world screen-free love with our actionable guides off-app dating strategies and psychological insights.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                  {/* HERO LOVE BUTTON */}

                  <button
                    type="button"
                    onClick={openLoveCalculator}
                    className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-rose-200"
                  >

                    <Heart className="h-4 w-4 fill-white" />

                    Free Love Calculator

                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />

                  </button>

                  {/* HERO TAROT BUTTON */}

                  <button
                    type="button"
                    onClick={openCosmicTarot}
                    className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-purple-200 bg-purple-50 px-6 py-3.5 text-sm font-semibold text-purple-600 shadow-sm transition-all duration-300 hover:border-purple-300 hover:bg-purple-100"
                  >

                    <Sparkles className="h-4 w-4" />

                    Free Tarot Tool

                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />

                  </button>

                </div>
<div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-400 sm:text-sm">

  <span className="inline-flex items-center gap-1.5">
    <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
    Personalized guidance
  </span>{" "}

  <span className="inline-flex items-center gap-1.5">
    <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
    Cosmic readings
  </span>{" "}

  <span className="inline-flex items-center gap-1.5">
    <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
    Interactive Tools
  </span>

</div>

              </div>
              
{/* HERO IMAGE */}
                  <div className="relative w-full aspect-[4/3] sm:aspect-auto sm:min-h-[440px] lg:min-h-[600px] overflow-hidden bg-rose-50/30">
                  <picture>
                    <source media="(max-width: 640px)" srcSet="/images/loveons-hero-600.webp" />
                    <img
                      src="/images/loveons-hero.webp"
                      alt="Couple sharing a loving moment"
                      width="1440"
                      height="960"
                      className="absolute inset-0 h-full w-full object-cover object-center"
                      loading="eager"
                      fetchPriority="high"
                      decoding="sync"
                    />
                  </picture>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-white/15 via-transparent to-transparent lg:from-white/25"
                />

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          TOOLS
          ONLY CARDS ARE SHOWN WHEN activeTool === null
      ===================================================== */}

      <section
        id="tools"
        className="order-1 relative scroll-mt-20 px-4 pb-8 pt-2 sm:order-2 sm:scroll-mt-24 sm:px-6 sm:pb-12 sm:pt-4 lg:px-8"
      >

        <div className="mx-auto max-w-4xl">

          <div className="mb-4 text-center sm:mb-6">

            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-rose-100 bg-white/80 px-3 py-1.5 text-xs font-semibold text-rose-500 shadow-sm">

              <Sparkles className="h-3.5 w-3.5" />

              Loveons Tools

            </div>

            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Simple tools for your relationship
            </h2>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Explore tools designed to help you understand
              and strengthen your connection.
            </p>

          </div>

          {/* =================================================
              ONLY TWO CARDS
          ================================================= */}

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
           {/* =================================================
                SITUATIONSHIP QUIZ CARD (TOP PRIORITY)
            ================================================= */}

            <button
              type="button"
              onClick={() => navigate('/tools/situationship-quiz')}
              aria-label="Take Am I in a Situationship Quiz"
              className="group relative h-full overflow-hidden rounded-[1.75rem] border border-rose-200 bg-white/90 p-3 text-left shadow-[0_12px_40px_rgba(225,29,72,0.10)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-[0_20px_50px_rgba(225,29,72,0.18)] focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2 sm:p-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-rose-200/40 blur-3xl transition-transform duration-500 group-hover:scale-125"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-pink-100/50 blur-3xl"
              />

              <div className="relative">
                <div className="mb-3 flex items-start justify-between sm:mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E11D48] to-pink-500 text-white shadow-lg shadow-rose-200 sm:h-12 sm:w-12">
                    <HeartHandshake className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>

                  <span className="rounded-full border border-rose-200 bg-[#FFF5F7] px-2.5 py-1 text-[11px] font-bold text-[#E11D48]">
                    2-Min Quiz
                  </span>
                </div>

                <h3 className="font-display text-sm font-bold text-slate-900 sm:text-xl">
                  Situationship Quiz
                </h3>

                <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500 sm:text-sm">
                  Not sure if you are dating or stuck in a gray zone? Take our 10-question clarity test.
                </p>

                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#E11D48] transition-colors group-hover:text-rose-700 sm:mt-5 sm:gap-1.5 sm:text-sm">
                  Take Situationship Quiz
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </button>

            {/* =================================================
                LOVE CALCULATOR CARD
            ================================================= */}

            <button
              type="button"
              onClick={openLoveCalculator}
              aria-label="Open Love Calculator"
              className="group relative h-full overflow-hidden rounded-[1.75rem] border border-rose-100 bg-white/85 p-3 text-left sm:p-6 shadow-[0_12px_40px_rgba(236,72,153,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-[0_20px_50px_rgba(236,72,153,0.14)] focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2 sm:p-6"
            >

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-pink-200/40 blur-3xl transition-transform duration-500 group-hover:scale-125"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-rose-100/40 blur-3xl"
              />

              <div className="relative">

                <div className="mb-3 flex items-start justify-between sm:mb-5">

                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl sm:h-12 sm:w-12 bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-200">

                    <Heart className="h-5 w-5 fill-white sm:h-6 sm:w-6" />

                  </div>

                  <span className="rounded-full border border-rose-100 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700">
                    Available
                  </span>

                </div>

                <h3 className="font-display text-sm font-bold text-slate-900 sm:text-xl">
                  Love Calculator
                </h3>

                <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500 sm:text-sm">
                  Explore your connection and discover
                  personalized relationship insights.
                </p>

                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold sm:mt-5 sm:gap-1.5 sm:text-sm text-rose-500 transition-colors group-hover:text-rose-600">

                  Try Love Calculator

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

                </div>

              </div>

            </button>

            {/* =================================================
                COSMIC LOVE TAROT CARD
            ================================================= */}

            <button
              type="button"
              onClick={openCosmicTarot}
              aria-label="Open Cosmic Love Tarot"
              className="group relative h-full overflow-hidden rounded-[1.75rem] border border-purple-100 bg-white/85 p-3 text-left sm:p-6 shadow-[0_12px_40px_rgba(139,92,246,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-[0_20px_50px_rgba(139,92,246,0.14)] focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 sm:p-6"
            >

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-200/40 blur-3xl transition-transform duration-500 group-hover:scale-125"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -left-8 h-28 w-28 rounded-full bg-pink-200/30 blur-3xl transition-transform duration-500 group-hover:scale-125"
              />

              <div className="relative">

                <div className="mb-3 flex items-start justify-between sm:mb-5">

                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl sm:h-12 sm:w-12 bg-gradient-to-br from-purple-500 via-violet-500 to-pink-500 text-white shadow-lg shadow-purple-200">

                    <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />

                  </div>

                  <span className="rounded-full border border-purple-100 bg-purple-50 px-2.5 py-1 text-[11px] font-semibold text-purple-700">
                    Daily Reading
                  </span>

                </div>

                <h3 className="font-display text-sm font-bold text-slate-900 sm:text-xl">
                  Cosmic Love Tarot
                </h3>

                <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500 sm:text-sm">
                  Discover your daily cosmic love reading,
                  tarot message, and romantic energy.
                </p>

                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold sm:mt-5 sm:gap-1.5 sm:text-sm text-purple-500 transition-colors group-hover:text-purple-600">

                  Try Cosmic Love Tarot

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

                </div>

              </div>

            </button>

            {/* =================================================
                LOVE MAGIC EYE CARD
            ================================================= */}

            <button
              type="button"
              onClick={openLoveMagicEye}
              aria-label="Open Love Magic Eye"
              className="group relative h-full overflow-hidden rounded-[1.75rem] border border-violet-200 bg-white/85 p-3 text-left shadow-[0_12px_40px_rgba(139,92,246,0.10)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-[0_20px_50px_rgba(139,92,246,0.18)] focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 sm:p-6"
              style={{ boxShadow: '0 0 20px rgba(168,85,247,0.08)' }}
            >

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-200/40 blur-3xl transition-transform duration-500 group-hover:scale-125"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -left-8 h-28 w-28 rounded-full bg-pink-200/30 blur-3xl transition-transform duration-500 group-hover:scale-125"
              />

              <div className="relative">

                <div className="mb-3 flex items-start justify-between sm:mb-5">

                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl sm:h-12 sm:w-12 bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-violet-200">

                    <Eye className="h-5 w-5 sm:h-6 sm:w-6" />

                  </div>

                  <span className="rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700">
                    New Tool
                  </span>

                </div>

                <h3 className="font-display text-sm font-bold text-slate-900 sm:text-xl">
                  Lover Astro Card
                </h3>

                <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500 sm:text-sm">
                  Discover the beauty of a celestial planet and
                  a sparkling gemstone in your Lover Astro Card.
                  
                </p>

                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold sm:mt-5 sm:gap-1.5 sm:text-sm text-violet-500 transition-colors group-hover:text-violet-600">

                  Try Lover Astro Card 

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

                </div>

              </div>

            </button>

          </div>
        </div>
      </section>
      </div>
    </>
)}

      {/* =====================================================
          LOVE CALCULATOR
          HIDDEN UNTIL CARD IS CLICKED
      ===================================================== */}

      {activeTool === 'love-calculator' && (
        <>
          <Seo
            title="Free Online Love Calculator - Test Your Relationship Compatibility"
            description="Calculate the love percentage between you and your partner instantly. Get accurate relationship insights based on names and love compatibility."
            path="/tools/love-calculator"
          />

          <section
            id="calculator"
            className="scroll-mt-24 px-4 pb-10 sm:px-6 lg:px-8"
          >

            <div className="mx-auto max-w-md">

              <div className="mb-4 flex items-center justify-between">

                <div>

                  <div className="flex items-center gap-2">

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50">

                      <Calculator className="h-4 w-4 text-rose-500" />

                    </div>

                    <h2 className="font-display text-xl font-bold text-slate-900">
                      Love Calculator
                    </h2>

                  </div>

                  <p className="mt-1 pl-11 text-xs text-slate-400">
                    Enter your details to explore your connection.
                  </p>
<button
  type="button"
  onClick={() => setShowCalculatorHelp(true)}
  aria-expanded={showCalculatorHelp}
  className="mt-3 ml-11 inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-100"
>
  How to Use Love Calculator
</button>

                </div>

                <button
                  type="button"
                  onClick={closeCalculator}
                  disabled={loading}
                  aria-label="Close Love Calculator"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500 disabled:cursor-not-allowed disabled:opacity-50"
                >

                  <X className="h-4 w-4" />

                </button>

              </div>
              {showCalculatorHelp && (
  <div
    className="mb-5 rounded-2xl border border-rose-100 bg-white p-5 shadow-sm"
    role="dialog"
    aria-modal="true"
    aria-labelledby="calculator-help-title"
  >
    <div className="mb-4 flex items-center justify-between gap-3">
      <h3
        id="calculator-help-title"
        className="text-lg font-bold text-slate-900"
      >
        How to Use the Love Calculator
      </h3>

      <button
        type="button"
        onClick={() => setShowCalculatorHelp(false)}
        aria-label="Close instructions"
        className="rounded-full px-3 py-1 text-xl text-slate-500 hover:bg-rose-50"
      >
        ×
      </button>
    </div>

    <p className="mb-4 text-sm leading-6 text-slate-600">
      Discover your connection with our Love Calculator.
      Follow these simple steps to get started.
    </p>

    <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-600">
      <li>Enter your name to begin.</li>

      <li>Select your gender and enter your age and height.</li>

      <li>Enter your partner's name and choose their gender.</li>

      <li>Add your partner's age and height.</li>

      <li>Select the love stage that best describes your relationship.</li>

      <li>
        Select Get My Relationship Tips to explore your result.
      </li>
    </ol>

    <div className="mt-5 border-t border-rose-100 pt-4">
      <h4 className="mb-2 text-sm font-bold text-slate-800">
        How Your Result Is Created
      </h4>

      <p className="text-sm leading-6 text-slate-600">
        Our team has researched and developed this experience
        using the details you enter. Your result is designed
        to offer an enjoyable way to explore relationship
        themes and discover helpful tips.
      </p>
    </div>

    <div className="mt-4 rounded-xl bg-rose-50 p-3">
      <h4 className="mb-1 text-sm font-bold text-rose-700">
        A Little Disclaimer
      </h4>

      <p className="text-xs leading-5 text-slate-600">
        This Love Calculator is made for entertainment and
        self-reflection only. It does not scientifically
        measure compatibility or predict the future of a
        relationship. Real relationships grow through
        communication trust and mutual understanding.
      </p>
    </div>
  </div>
)}

              <InputCard
                person1={person1}
                person2={person2}
                experience={experience}
                onChangePerson1={updatePerson1}
                onChangePerson2={updatePerson2}
                onChangeExperience={(value) => {
                  setExperience(value);
                  setValidationError('');
                }}
                onGenerate={handleGenerate}
                loading={loading}
                validationError={validationError}
              />

            </div>

          </section>
        </>
      )}

      {/* =====================================================
          LOVE CALCULATOR RESULTS
      ===================================================== */}

      {activeTool === 'love-calculator' &&
        (loading || result) && (
          <section
            id="results"
            className="scroll-mt-24 px-4 pb-10 sm:px-6 lg:px-8"
          >

            <div className="mx-auto mt-2 max-w-md">

              {loading && (
                <div className="fade-in rounded-3xl border border-rose-100 bg-white p-10 text-center shadow-xl shadow-rose-100">

                  <div className="relative mb-4 inline-flex">

                    <span className="absolute inline-flex h-16 w-16 animate-ping rounded-full bg-rose-300 opacity-30" />

                    <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-purple-500">

                      <Heart className="h-7 w-7 fill-white text-white" />

                    </span>

                  </div>

                  <p className="mb-1 text-lg font-bold text-gray-700">
                    Analyzing your connection...
                  </p>

                  <p className="text-sm text-gray-400">
                    Crafting personalized recommendations
                  </p>

                </div>
              )}

              {result && (
                <ResultsDisplay
                  result={result}
                  person1Name={person1.name}
                  person2Name={person2.name}
                  onReset={() => {
                    handleReset();
                    setActiveTool(null);
                  }}
                />
              )}

            </div>

          </section>
        )}

      {/* =====================================================
          COSMIC LOVE TAROT
          HIDDEN UNTIL CARD IS CLICKED
      ===================================================== */}

      {activeTool === 'cosmic-tarot' && (
        <>
          <Seo
            title="Cosmic Love Tarot - Free Daily Romantic Tarot Reading"
            description="Discover your daily cosmic love tarot reading. Get deep spiritual messages about your romantic energy and relationship destiny."
            path="/tools/tarot"
          />

          <section
            id="cosmic-tarot"
            className="scroll-mt-24 px-4 pb-12 sm:px-6 lg:px-8"
          >

            <div className="mx-auto max-w-4xl">

              <div className="mb-4 flex items-center justify-between">

                <div>

                  <div className="flex items-center gap-2">

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50">

                      <Sparkles className="h-4 w-4 text-purple-500" />

                    </div>

                    <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
                      Cosmic Love Tarot
                    </h2>

                  </div>

                  <p className="mt-1 pl-11 text-xs text-slate-400 sm:text-sm">
                    Discover today&apos;s Cosmic Love Tarot reading.
                  </p>

                </div>

                <button
                  type="button"
                  onClick={closeCosmicTarot}
                  aria-label="Close Cosmic Love Tarot"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 transition-all hover:border-purple-200 hover:bg-purple-50 hover:text-purple-500"
                >

                  <X className="h-4 w-4" />

                </button>

              </div>

              <CosmicTarot />

            </div>

          </section>
        </>
      )}

      {/* =====================================================
          BLOG
          ONLY WHEN NO TOOL IS OPEN
      ===================================================== */}

      {!result &&
        !loading &&
        activeTool === null && (
          <section id="blog">
            <BlogSection />
          </section>
        )}

    </>
  );
}

