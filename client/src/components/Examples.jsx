import useIntersection from '../hooks/useIntersection';

const EXAMPLES = [
  {
    id: 1,
    caption: 'Cityscape at dusk — 65 frames, 30fps',
    frame1: '/examples/ex1_frame1.png',
    frame2: '/examples/ex1_frame2.png',
    output: '/examples/ex1_output.mp4',
  },
  {
    id: 2,
    caption: 'Portrait motion — 33 frames, 24fps',
    frame1: '/examples/ex2_frame1.png',
    frame2: '/examples/ex2_frame2.png',
    output: '/examples/ex2_output.mp4',
  },
  {
    id: 3,
    caption: 'Nature timelapse — 129 frames, 30fps',
    frame1: '/examples/ex3_frame1.png',
    frame2: '/examples/ex3_frame2.png',
    output: '/examples/ex3_output.mp4',
  },
];

function ExampleCard({ example }) {
  const [ref, isVisible] = useIntersection();

  return (
    <div
      ref={ref}
      className={`example-card rounded-lg border border-neutral-200 bg-white p-4 transition-all duration-500 dark:border-neutral-700 dark:bg-neutral-900 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <div className="placeholder-img flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-md border-2 border-dashed border-neutral-300 bg-neutral-100 text-center text-[10px] italic text-neutral-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
          {/* [Frame 1 placeholder — {example.frame1}] */}
          Frame 1
        </div>
        <div className="placeholder-img flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-md border-2 border-dashed border-neutral-300 bg-neutral-100 text-center text-[10px] italic text-neutral-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
          {/* [Frame 2 placeholder — {example.frame2}] */}
          Frame 2
        </div>
        <span className="text-neutral-400">→</span>
        <div className="placeholder-video flex h-20 min-w-[120px] flex-1 items-center justify-center rounded-md border-2 border-dashed border-neutral-300 bg-neutral-100 text-center text-[10px] italic text-neutral-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
          {/* [Output video placeholder — {example.output}] */}
          Output video
        </div>
      </div>
      <p className="mt-3 text-sm text-neutral-500">{example.caption}</p>
    </div>
  );
}

export default function Examples() {
  return (
    <section id="examples" className="px-4 py-20 bg-neutral-50 dark:bg-neutral-950">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold text-neutral-900 dark:text-white">
          Examples
        </h2>
        <p className="mt-2 text-center text-neutral-600 dark:text-neutral-400">
          See what FrameForge can create from just two images
        </p>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {EXAMPLES.map((ex) => (
            <ExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </div>
    </section>
  );
}
