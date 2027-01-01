
import { Header } from '../components/Header';
import { UrlInput } from '../components/UrlInput';
import { RecentVideos } from '../components/RecentVideos';
import {
  EyeOff,
  Timer,
  Target,
  BookOpen,
  ArrowDown,
  Sparkles,
} from 'lucide-react';

const features = [
  {
    icon: EyeOff,
    title: 'Distraction-Free Watching',
    description:
      'Enjoy your videos without recommendations, comments, or unnecessary distractions.',
  },
  {
    icon: Timer,
    title: 'Built-In Break Timer',
    description:
      'Take planned breaks and give your mind time to recharge between learning sessions.',
  },
  {
    icon: Target,
    title: 'Stay Focused',
    description:
      'Keep your attention on what matters instead of falling into endless scrolling.',
  },
  {
    icon: BookOpen,
    title: 'Learn at Your Pace',
    description:
      'Build better learning habits and make every study session more meaningful.',
  },
];

export function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080D18] text-white">

      {/* Background atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 50% 15%, rgba(70, 100, 170, 0.30), transparent 55%),
            radial-gradient(ellipse at 10% 70%, rgba(45, 75, 130, 0.18), transparent 45%),
            radial-gradient(ellipse at 90% 80%, rgba(70, 50, 120, 0.16), transparent 45%)
          `,
        }}
      />

      <div className="relative z-10">
        <Header />

        {/* HERO */}
        <main>
          <section className="flex min-h-[760px] flex-col items-center justify-center px-5 pb-24 pt-24 text-center sm:min-h-[850px]">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium tracking-widest text-white/75 backdrop-blur-xl">
              <Sparkles className="h-4 w-4" />
              A BETTER WAY TO LEARN
            </div>

            <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Learn Without
              <span className="block bg-gradient-to-r from-blue-300 via-white to-violet-300 bg-clip-text text-transparent">
                Noise.
              </span>
              Practice With Focus.
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">
              Your space for focused learning, practical activities, and
              distraction-free video watching. Less noise, more progress.
            </p>

            <div className="mt-10 w-full max-w-2xl rounded-3xl border border-white/15 bg-white/[0.06] p-3 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-5">
              <div className="mb-3 text-left text-xs font-semibold uppercase tracking-wider text-white/45">
                Start your focused session
              </div>
              <div className="flex justify-center">
                <UrlInput autoFocus />
              </div>
              <p className="mt-3 text-xs text-white/40">
                Paste a YouTube link and start watching without distractions.
              </p>
            </div>

            <a
              href="#features"
              className="mt-16 inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-white/90"
            >
              Discover FocusTube
              <ArrowDown className="h-4 w-4" />
            </a>
          </section>

          {/* FEATURES */}
          <section
            id="features"
            className="mx-auto max-w-6xl px-5 pb-28 pt-16 sm:px-8"
          >
            <div className="mb-14 text-center">
              <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-blue-300">
                BUILT FOR BETTER HABITS
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Focus on What Matters.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
                Everything you need for a calmer, more intentional learning
                experience.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="group rounded-[2rem] border border-white/10 bg-white/[0.035] p-8 shadow-lg shadow-black/10 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07] sm:p-10"
                  >
                    <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.07] text-blue-200 transition group-hover:bg-blue-400/15">
                      <Icon className="h-7 w-7" />
                    </div>

                    <div className="mb-3 text-xs tracking-widest text-white/30">
                      0{index + 1}
                    </div>

                    <h3 className="text-xl font-semibold sm:text-2xl">
                      {feature.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-7 text-white/55">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* PRACTICAL */}
          <section
            id="practical"
            className="mx-auto max-w-6xl px-5 pb-28 sm:px-8"
          >
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-16 text-center backdrop-blur-xl sm:px-12 sm:py-24">
              <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-blue-300">
                COMING NEXT
              </p>

              <h2 className="text-3xl font-bold sm:text-5xl">
                Turn Learning Into Doing.
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
                We're working on practical learning experiences that will
                help you apply what you learn, build skills, and make progress.
              </p>

              <div className="mt-9 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-medium text-white/75">
                <Sparkles className="h-4 w-4 text-blue-300" />
                Practical Mode — Coming Soon
              </div>
            </div>
          </section>

          {/* LEARN */}
          <section
            id="learn"
            className="mx-auto max-w-6xl px-5 pb-24 sm:px-8"
          >
            <div className="border-t border-white/10 pt-12 text-center">
              <p className="text-xs font-semibold tracking-[0.3em] text-violet-300">
                THE NEXT CHAPTER
              </p>
              <h2 className="mt-5 text-3xl font-bold sm:text-5xl">
                Something New Is Coming.
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/50">
                New ways to learn, practice, and grow. Stay tuned.
              </p>
              <div className="mt-8 text-sm font-medium tracking-widest text-white/35">
                FOCUSTUBE
              </div>
            </div>
          </section>

          {/* RECENT VIDEOS */}
          <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
            <RecentVideos />
          </section>
        </main>
      </div>
    </div>
  );
}
