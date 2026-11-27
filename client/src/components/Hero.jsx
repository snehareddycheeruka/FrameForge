export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-24 text-neutral-900 transition-colors sm:py-32 dark:bg-neutral-950 dark:text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">

        {/* Hero text */}
        <div className="mx-auto max-w-3xl text-center">

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-100 px-4 py-2 text-sm text-neutral-700 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-neutral-300">
            <span className="h-2 w-2 rounded-full bg-accent" />
            AI-Powered Frame Interpolation
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Bring the frames
            <span className="block bg-gradient-to-r from-accent to-purple-400 bg-clip-text text-transparent">
              in between to life.
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-neutral-600 sm:text-xl dark:text-neutral-400">
            Transform two still images into smooth motion with FrameForge,
            powered by Google&apos;s FILM frame interpolation model.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#auth"
              className="rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:scale-[1.02] hover:opacity-90"
            >
              Start Creating
            </a>

            <a
              href="#how-it-works"
              className="rounded-xl border border-neutral-200 bg-neutral-100 px-7 py-3.5 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-200 dark:border-white/10 dark:bg-white/5 dark:text-neutral-200 dark:hover:bg-white/10"
            >
              How it works
            </a>
          </div>
        </div>

        {/* FILM DEMO */}
        <div className="mx-auto mt-20 max-w-5xl">
          <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 p-4 shadow-xl shadow-neutral-200/50 sm:p-6 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-black/30">

            {/* Demo heading */}
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  See FILM in action
                </p>

                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                  Two photos transformed into smooth motion.
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3 py-1.5 text-xs font-medium text-purple-600 dark:border-purple-500/20 dark:bg-purple-500/10 dark:text-purple-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-purple-500" />
                FILM AI
              </div>
            </div>

            {/* Actual Google FILM demonstration */}
            <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-black shadow-lg dark:border-white/10">

              <div className="aspect-video sm:aspect-[16/8]">
                <img
                  src="https://raw.githubusercontent.com/google-research/frame-interpolation/main/moment.gif"
                  alt="Google FILM frame interpolation demonstration"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4">
                <div className="rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
                  ✦ AI INTERPOLATED
                </div>
              </div>

              <div className="absolute bottom-4 right-4">
                <div className="rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
                  Smooth Motion
                </div>
              </div>
            </div>

            {/* Process indicator */}
            <div className="mt-5 flex flex-col items-center justify-center gap-3 rounded-xl border border-neutral-200 bg-white px-5 py-4 sm:flex-row dark:border-white/5 dark:bg-black/20">

              <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                Starting Frame
              </span>

              <span className="text-accent">
                →
              </span>

              <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-600 dark:bg-purple-500/10 dark:text-purple-300">
                FILM generates intermediate frames
              </span>

              <span className="text-accent">
                →
              </span>

              <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                Smooth Video
              </span>

            </div>
          </div>
        </div>

        {/* Technology labels */}
        <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs text-neutral-500 dark:text-neutral-600">
          <span>Google FILM</span>
          <span>•</span>
          <span>GPU accelerated</span>
          <span>•</span>
          <span>MP4 export</span>
        </div>

      </div>
    </section>
  );
}