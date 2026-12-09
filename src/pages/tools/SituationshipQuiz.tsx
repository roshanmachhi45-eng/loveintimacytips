import { Link } from 'react-router-dom';
import { HeartHandshake, ShieldCheck } from 'lucide-react';
import QuizEngine from '../../components/QuizEngine';
import Seo from '../../components/Seo';
import { QUIZZES_DATA } from '../../data/quizzesData';

export default function SituationshipQuiz() {
  const quizData = QUIZZES_DATA.situationship;

  return (
    <>
      <Seo
        title={quizData.seo.metaTitle}
        description={quizData.seo.metaDescription}
        path={`/tools/${quizData.slug}`}
      />
      <Helmet>
        <title>{quizData.seo.metaTitle}</title>
        <meta name="description" content={quizData.seo.metaDescription} />
        <link rel="canonical" href={quizData.seo.canonical} />
        <meta property="og:title" content={quizData.seo.metaTitle} />
        <meta property="og:description" content={quizData.seo.metaDescription} />
        <meta property="og:url" content={quizData.seo.canonical} />
        <meta property="og:type" content="website" />
      </Helmet>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        {/* 1. HERO HEADER */}
        <header className="mx-auto mb-8 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-[#FFF5F7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E11D48]">
            <HeartHandshake className="h-3.5 w-3.5" />
            {quizData.badge}
          </div>

          <h1 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            {quizData.title}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-gray-600 sm:text-lg">
            {quizData.subtitle}
          </p>
        </header>

        {/* 2. INTERACTIVE TOOL CONTAINER */}
        <section aria-label="Situationship Quiz Tool">
          <QuizEngine quizData={quizData} />
        </section>

        {/* 3. SEO CONTENT SECTION (HEMINGWAY GRADE 3-4, NATURAL US TONE) */}
        <article className="mx-auto mt-14 max-w-3xl text-gray-700">
          <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
            What Is a Situationship? (And Why Does It Hurt So Much?)
          </h2>
          <p className="mt-3 text-base leading-relaxed">
            Let’s be real. Dating today can feel super confusing. One day, they text you sweet
            good-morning notes. The next day, they go silent for three days straight.
          </p>
          <p className="mt-3 text-base leading-relaxed">
            If you have ever asked yourself, <em>&ldquo;What are we?&rdquo;</em>, you might be in a{' '}
            <strong>situationship</strong>.
          </p>
          <p className="mt-3 text-base leading-relaxed">
            A situationship is more than a hookup, but less than a real relationship. You act like
            a couple. You share secrets, hold hands, and spend weekends together. Yet, there is no
            label, no promise, and no real plan for the future.
          </p>
          <p className="mt-3 text-base leading-relaxed">
            Why does this mess with your head so much? Because your brain loves steady rewards.
            When someone gives you love one day and pulls away the next, your stress shoots up. You
            start overthinking every single text. That rollercoaster feeling is not deep love. It
            is just anxiety.
          </p>

          <h2 className="mt-9 text-2xl font-extrabold text-gray-900">
            7 Clear Signs You Are in a Situationship
          </h2>
          <p className="mt-2 text-base leading-relaxed">
            Still not sure where you stand? Look at these seven common signs:
          </p>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-base leading-relaxed">
            <li>
              <strong>Every plan is last-minute:</strong> They rarely ask you out days ahead. Most
              hangouts start with a late-night <em>&ldquo;U up?&rdquo;</em> or{' '}
              <em>&ldquo;What are you doing tonight?&rdquo;</em> text.
            </li>
            <li>
              <strong>You stay hidden from their life:</strong> You have not met their best
              friends or family. Most of your dates happen at your place or theirs.
            </li>
            <li>
              <strong>They dodge future talk:</strong> Bring up a concert next month, and they
              suddenly change the subject.
            </li>
            <li>
              <strong>Hot and cold texting:</strong> They blow up your phone for two days, then
              disappear without a word.
            </li>
            <li>
              <strong>You walk on eggshells:</strong> You hold back your true feelings because you
              do not want to scare them off.
            </li>
            <li>
              <strong>No talk about exclusivity:</strong> You feel loyal to them, but you have no
              clue if they are still on dating apps.
            </li>
            <li>
              <strong>You feel drained after dates:</strong> Instead of feeling safe and happy, you
              go home feeling worried and unsure.
            </li>
          </ul>

          <h2 className="mt-9 text-2xl font-extrabold text-gray-900">
            Why Do People Stay in Situationships?
          </h2>
          <p className="mt-2 text-base leading-relaxed">
            If situationships feel so stressful, why do we stay in them? Usually, it comes down to
            two simple reasons.
          </p>

          <h3 className="mt-5 text-lg font-bold text-gray-900">
            1. Your Attachment Style Gets Triggered
          </h3>
          <p className="mt-2 text-base leading-relaxed">
            People with an anxious attachment style often try to &ldquo;earn&rdquo; love. When a
            partner pulls away, you work even harder to prove your worth. Want to see if this is
            happening to you? Take our quick{' '}
            <Link
              to="/tools/anxious-attachment-test"
              className="font-semibold text-[#E11D48] underline hover:text-rose-700"
            >
              Anxious Attachment Test
            </Link>{' '}
            to learn how you bond in love.
          </p>

          <h3 className="mt-5 text-lg font-bold text-gray-900">
            2. You Fall for Their Potential
          </h3>
          <p className="mt-2 text-base leading-relaxed">
            Many people date the person they <em>hope</em> someone will become. You tell yourself,
            <em>&ldquo;Once work slows down, they will commit.&rdquo;</em> Here is the truth: when
            someone truly wants you, they make time. They do not leave you guessing. You can also
            spot early warning signs with our{' '}
            <Link
              to="/tools/dating-red-flag-test"
              className="font-semibold text-[#E11D48] underline hover:text-rose-700"
            >
              Dating Red Flag Test
            </Link>
            .
          </p>

          <h2 className="mt-9 text-2xl font-extrabold text-gray-900">
            How to Get Clarity Without Starting a Fight
          </h2>
          <p className="mt-2 text-base leading-relaxed">
            You deserve to know where you stand. You do not need to beg, cry, or play games to get
            an answer. Just be calm and honest.
          </p>
          <p className="mt-3 text-base leading-relaxed">
            Next time you hang out, try saying this:
            <em>
              {' '}
              &ldquo;I really like spending time with you. Right now, I am looking for a real,
              exclusive relationship. How do you feel about where we are going?&rdquo;
            </em>
          </p>
          <p className="mt-3 text-base leading-relaxed">
            Listen closely to what they say. Even better, watch what they do next. If they say{' '}
            <em>&ldquo;I’m not ready for a label,&rdquo;</em> believe them. Walking away hurts for
            a week, but staying in a dead-end loop hurts for years. Need more tips on meeting
            serious partners? Check out our{' '}
            <Link
              to="/blog?category=Off-App%20Dating"
              className="font-semibold text-[#E11D48] underline hover:text-rose-700"
            >
              Off-App Dating guides on Loveons
            </Link>
            .
          </p>

          {/* 4-QUESTION FAQ SECTION */}
          <h2 className="mt-10 text-2xl font-extrabold text-gray-900">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-4">
            <div className="rounded-2xl border border-rose-100 bg-[#FFF5F7]/60 p-5">
              <h3 className="text-base font-bold text-gray-900">
                1. How long is too long for a situationship?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                Two to three months is plenty of time to know if you want to date someone
                exclusively. If you hit month four and still have no label, you are stuck in a
                situationship.
              </p>
            </div>

            <div className="rounded-2xl border border-rose-100 bg-[#FFF5F7]/60 p-5">
              <h3 className="text-base font-bold text-gray-900">
                2. Can a situationship turn into a real relationship?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                Yes, it can—but only if both people want the same thing. One of you has to speak up
                and ask for clarity, and the other person must happily step up.
              </p>
            </div>

            <div className="rounded-2xl border border-rose-100 bg-[#FFF5F7]/60 p-5">
              <h3 className="text-base font-bold text-gray-900">
                3. Why does a situationship breakup hurt so bad?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                
                Because you never got closure. You are not just grieving the person—you are grieving
                all the hopes and future plans you dreamed about in your head.
              </p>
            </div>

            <div className="rounded-2xl border border-rose-100 bg-[#FFF5F7]/60 p-5">
              <h3 className="text-base font-bold text-gray-900">
                4. Should I ghost them or talk to them first?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                Always talk first. Saying what you want out loud shows self-respect. Plus, you get
                a clear answer instead of wondering “what if” later.
              </p>
            </div>
          </div>

          {/* 4. E-E-A-T FOOTER NOTE */}
          <footer className="mt-10 flex items-center gap-2.5 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-xs text-gray-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#E11D48]" />
            <span>
              Reviewed by Loveons Editorial Team for educational &amp; relationship insight
              purposes.
            </span>
          </footer>
        </article>
      </main>
    </>
  );
}

