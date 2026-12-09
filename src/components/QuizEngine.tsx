import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  RotateCcw,
  Share2,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { User } from 'firebase/auth';
import type { QuizConfig } from '../data/quizzesData';

interface QuizEngineProps {
  quizData: QuizConfig;
}

export default function QuizEngine({ quizData }: QuizEngineProps) {
  const { title, questions, results, pdfOffer } = quizData;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { points: number; optionIdx: number }>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    const checkAuth = async () => {
      try {
        const { auth } = await import('../firebase');
        const { onAuthStateChanged } = await import('firebase/auth');
        unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          setUser(currentUser);
        });
      } catch (err) {
        console.error('Auth check skipped:', err);
      }
    };
    checkAuth();
    return () => unsubscribe?.();
  }, []);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  const handleSelectOption = (points: number, optionIdx: number) => {
    const updatedAnswers = {
      ...answers,
      [currentIndex]: { points, optionIdx },
    };
    setAnswers(updatedAnswers);

    window.setTimeout(() => {
      if (currentIndex < totalQuestions - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setIsCompleted(true);
      }
    }, 240);
  };

  const calculateTotalScore = () => {
    return Object.values(answers).reduce((sum, item) => sum + item.points, 0);
  };

  const getMatchedResult = () => {
    const score = calculateTotalScore();
    return (
      results.find((r) => score >= r.minScore && score <= r.maxScore) ||
      results[results.length - 1]
    );
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIndex(0);
    setIsCompleted(false);
    setSavedSuccess(false);
    setCopied(false);
  };

  const handleShareResult = async () => {
    const matched = getMatchedResult();
    const shareText = `I got "${matched.title}" (${matched.badge}) on the ${title}! Take the free test on Loveons:`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to copy link if user cancels share sheet
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const handleSaveToProfile = async () => {
    try {
      if (!user) {
        const { signInWithGoogle } = await import('../firebase');
        await signInWithGoogle();
      }
      const matched = getMatchedResult();
      const savedKey = `loveons_quiz_${quizData.id}`;
      localStorage.setItem(
        savedKey,
        JSON.stringify({
          quizTitle: title,
          resultTitle: matched.title,
          badge: matched.badge,
          savedAt: new Date().toISOString(),
        })
      );
      setSavedSuccess(true);
    } catch (error) {
      console.error('Save to profile error:', error);
    }
  };

  return (
    <div
      className="mx-auto w-full max-w-3xl overflow-hidden border border-rose-200/80 bg-[#FFF5F7] shadow-[0_16px_48px_rgba(225,29,72,0.09)]"
      style={{ borderRadius: '16px' }}
    >
      {!isCompleted ? (
        <div className="p-5 sm:p-8">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#E11D48]">
              <span>
                Question {currentIndex + 1} of {totalQuestions}
              </span>
              <span>{progressPercent}% Complete</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-rose-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#E11D48] to-pink-500 transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <h2 className="mb-6 text-xl font-extrabold leading-snug text-gray-900 sm:text-2xl">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = answers[currentIndex]?.optionIdx === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(option.points, idx)}
                  className={`group flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all duration-200 active:scale-[0.99] ${
                    isSelected
                      ? 'border-[#E11D48] bg-rose-100/80 text-gray-900 shadow-sm'
                      : 'border-rose-100 bg-white text-gray-700 hover:border-rose-300 hover:bg-rose-50/70'
                  }`}
                >
                  <span className="pr-3 text-sm font-medium leading-relaxed sm:text-base">
                    {option.text}
                  </span>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                      isSelected
                        ? 'border-[#E11D48] bg-[#E11D48] text-white'
                        : 'border-rose-200 text-rose-400 group-hover:border-[#E11D48]'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Prev / Next Controls */}
          <div className="mt-7 flex items-center justify-between border-t border-rose-100 pt-4">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-gray-500 transition hover:bg-white hover:text-[#E11D48] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            {answers[currentIndex] !== undefined && currentIndex < totalQuestions - 1 && (
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => prev + 1)}
                className="flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#E11D48] shadow-sm transition hover:bg-rose-50"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* RESULT SCREEN */
        <div className="p-6 sm:p-9">
          {(() => {
            const matched = getMatchedResult();
            const rawScore = calculateTotalScore();
            const maxPossible = results[results.length - 1].maxScore;
            const scorePercentage = Math.min(
              100,
              Math.round((rawScore / maxPossible) * 100)
            );

            return (
              <div>
                <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-[#E11D48]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {matched.badge}
                </div>

                <h2 className="text-2xl font-black text-gray-900 sm:text-3xl">
                  {matched.title}
                </h2>

                <div className="my-5 rounded-2xl border border-rose-100 bg-white p-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-gray-600">
                    <span>Your Result Score</span>
                    <span className="text-[#E11D48]">{scorePercentage}%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-rose-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#E11D48] to-pink-500 transition-all duration-700"
                      style={{ width: `${scorePercentage}%` }}
                    />
                  </div>
                </div>

                <p className="text-base leading-relaxed text-gray-700">
                  {matched.summary}
                </p>

                {/* 3 Actionable Tips */}
                <div className="mt-6 rounded-2xl border border-rose-100 bg-white p-5">
                  <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-[#E11D48]">
                    3 Actionable Next Steps for You
                  </h3>
                  <ul className="space-y-3">
                    {matched.tips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48]" />
                        <span>{tip}</span>
                        import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  RotateCcw,
  Share2,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { User } from 'firebase/auth';
import type { QuizConfig } from '../data/quizzesData';

interface QuizEngineProps {
  quizData: QuizConfig;
}

export default function QuizEngine({ quizData }: QuizEngineProps) {
  const { title, questions, results, pdfOffer } = quizData;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { points: number; optionIdx: number }>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    const checkAuth = async () => {
      try {
        const { auth } = await import('../firebase');
        const { onAuthStateChanged } = await import('firebase/auth');
        unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          setUser(currentUser);
        });
      } catch (err) {
        console.error('Auth check skipped:', err);
      }
    };
    checkAuth();
    return () => unsubscribe?.();
  }, []);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  const handleSelectOption = (points: number, optionIdx: number) => {
    const updatedAnswers = {
      ...answers,
      [currentIndex]: { points, optionIdx },
    };
    setAnswers(updatedAnswers);

    window.setTimeout(() => {
      if (currentIndex < totalQuestions - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setIsCompleted(true);
      }
    }, 240);
  };

  const calculateTotalScore = () => {
    return Object.values(answers).reduce((sum, item) => sum + item.points, 0);
  };

  const getMatchedResult = () => {
    const score = calculateTotalScore();
    return (
      results.find((r) => score >= r.minScore && score <= r.maxScore) ||
      results[results.length - 1]
    );
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIndex(0);
    setIsCompleted(false);
    setSavedSuccess(false);
    setCopied(false);
  };

  const handleShareResult = async () => {
    const matched = getMatchedResult();
    const shareText = `I got "${matched.title}" (${matched.badge}) on the ${title}! Take the free test on Loveons:`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to copy link if user cancels share sheet
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const handleSaveToProfile = async () => {
    try {
      if (!user) {
        const { signInWithGoogle } = await import('../firebase');
        await signInWithGoogle();
      }
      const matched = getMatchedResult();
      const savedKey = `loveons_quiz_${quizData.id}`;
      localStorage.setItem(
        savedKey,
        JSON.stringify({
          quizTitle: title,
          resultTitle: matched.title,
          badge: matched.badge,
          savedAt: new Date().toISOString(),
        })
      );
      setSavedSuccess(true);
    } catch (error) {
      console.error('Save to profile error:', error);
    }
  };

  return (
    <div
      className="mx-auto w-full max-w-3xl overflow-hidden border border-rose-200/80 bg-[#FFF5F7] shadow-[0_16px_48px_rgba(225,29,72,0.09)]"
      style={{ borderRadius: '16px' }}
    >
      {!isCompleted ? (
        <div className="p-5 sm:p-8">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#E11D48]">
              <span>
                Question {currentIndex + 1} of {totalQuestions}
              </span>
              <span>{progressPercent}% Complete</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-rose-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#E11D48] to-pink-500 transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <h2 className="mb-6 text-xl font-extrabold leading-snug text-gray-900 sm:text-2xl">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = answers[currentIndex]?.optionIdx === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(option.points, idx)}
                  className={`group flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all duration-200 active:scale-[0.99] ${
                    isSelected
                      ? 'border-[#E11D48] bg-rose-100/80 text-gray-900 shadow-sm'
                      : 'border-rose-100 bg-white text-gray-700 hover:border-rose-300 hover:bg-rose-50/70'
                  }`}
                >
                  <span className="pr-3 text-sm font-medium leading-relaxed sm:text-base">
                    {option.text}
                  </span>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                      isSelected
                        ? 'border-[#E11D48] bg-[#E11D48] text-white'
                        : 'border-rose-200 text-rose-400 group-hover:border-[#E11D48]'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Prev / Next Controls */}
          <div className="mt-7 flex items-center justify-between border-t border-rose-100 pt-4">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-gray-500 transition hover:bg-white hover:text-[#E11D48] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            {answers[currentIndex] !== undefined && currentIndex < totalQuestions - 1 && (
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => prev + 1)}
                className="flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#E11D48] shadow-sm transition hover:bg-rose-50"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* RESULT SCREEN */
        <div className="p-6 sm:p-9">
          {(() => {
            const matched = getMatchedResult();
            const rawScore = calculateTotalScore();
            const maxPossible = results[results.length - 1].maxScore;
            const scorePercentage = Math.min(
              100,
              Math.round((rawScore / maxPossible) * 100)
            );

            return (
              <div>
                <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-[#E11D48]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {matched.badge}
                </div>

                <h2 className="text-2xl font-black text-gray-900 sm:text-3xl">
                  {matched.title}
                </h2>

                <div className="my-5 rounded-2xl border border-rose-100 bg-white p-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-gray-600">
                    <span>Your Result Score</span>
                    <span className="text-[#E11D48]">{scorePercentage}%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-rose-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#E11D48] to-pink-500 transition-all duration-700"
                      style={{ width: `${scorePercentage}%` }}
                    />
                  </div>
                </div>

                <p className="text-base leading-relaxed text-gray-700">
                  {matched.summary}
                </p>

                {/* 3 Actionable Tips */}
                <div className="mt-6 rounded-2xl border border-rose-100 bg-white p-5">
                  <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-[#E11D48]">
                    3 Actionable Next Steps for You
                  </h3>                  
                 <ul className="space-y-3">
                    {matched.tips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48]" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Share & Save Buttons */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleShareResult}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E11D48] to-pink-500 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:opacity-95 active:scale-[0.99]"
                  >
                    <Share2 className="h-4 w-4" />
                    {copied ? 'Result Link Copied!' : 'Share Result'}
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveToProfile}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-5 py-3.5 text-sm font-bold text-[#E11D48] shadow-sm transition hover:bg-rose-50 active:scale-[0.99]"
                  >
                    <BookmarkCheck className="h-4 w-4" />
                    {savedSuccess
                      ? 'Saved to Loveons Profile!'
                      : user
                        ? 'Save to My Loveons Profile'
                        : 'Login to Save Result'}
                  </button>
                </div>

                {/* Non-Intrusive $3.99 PDF Guide Offer */}
                {pdfOffer && (
                  <div className="mt-6 rounded-2xl border border-rose-200 bg-white p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-[#E11D48]">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#E11D48]">
                          Recommended Workbook • {pdfOffer.price}
                        </span>
                        <h4 className="mt-0.5 text-base font-extrabold text-gray-900">
                          {pdfOffer.title}
                        </h4>
                        <p className="mt-1 text-sm text-gray-600">{pdfOffer.description}</p>
                        <Link
                          to={pdfOffer.link}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-rose-50 px-4 py-2 text-xs font-bold text-[#E11D48] transition hover:bg-rose-100"
                        >
                          {pdfOffer.ctaText}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {/* Retake Button */}
                <div className="mt-6 text-center">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 transition hover:text-[#E11D48]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Retake This Quiz
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}


