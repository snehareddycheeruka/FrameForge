const FEATURES = [
  {
    icon: '🎞️',
    title: 'FILM model',
    description: "Google's state-of-the-art frame interpolation",
  },
  {
    icon: '📚',
    title: 'Recursive depth',
    description: 'Up to 8 levels — 257 frames from 2 images',
  },
  {
    icon: '⚡',
    title: 'GPU-accelerated',
    description: 'Runs on Colab T4, results in under 2 minutes',
  },
  {
    icon: '🕐',
    title: 'Job history',
    description: 'Your last 5 interpolations saved and replayable',
  },
  {
    icon: '🔒',
    title: 'Secure auth',
    description: 'JWT-based login, your jobs are private',
  },
  {
    icon: '⬇️',
    title: 'MP4 export',
    description: 'Download your interpolated video instantly',
  },
];

export default function Features() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold text-neutral-900 dark:text-white">
          Features
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border border-neutral-200 bg-white p-6 dark:border-neutral-700 dark:bg-neutral-900"
            >
              <span className="text-2xl" role="img" aria-hidden="true">
                {feature.icon}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-neutral-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
