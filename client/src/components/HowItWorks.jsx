const STEPS = [
  {
    num: 1,
    title: 'Connect Colab',
    desc: 'Paste your ngrok tunnel URL',
  },
  {
    num: 2,
    title: 'Upload two frames',
    desc: 'Choose your starting and ending frames',
  },
  {
    num: 3,
    title: 'Choose settings',
    desc: 'Set interpolation depth and video FPS',
  },
  {
    num: 4,
    title: 'Get your video',
    desc: 'Generate and download the smooth MP4',
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white px-4 py-20 dark:bg-neutral-950"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Simple workflow
          </p>

          <h2 className="mt-3 text-3xl font-bold text-neutral-900 dark:text-white sm:text-4xl">
            How it works
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-neutral-600 dark:text-neutral-400">
            Turn two still frames into smooth motion in just a few simple steps.
          </p>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
          {/* Connecting line */}
          <div className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-neutral-300 dark:bg-neutral-800 md:block" />

          {STEPS.map((step) => (
            <div key={step.num} className="relative text-center">
              <div
                className="
                  relative z-10 mx-auto flex h-12 w-12
                  items-center justify-center rounded-full
                  border border-accent/40
                  bg-white
                  text-lg font-bold text-neutral-900
                  shadow-[0_0_25px_rgba(124,58,237,0.25)]
                  dark:bg-neutral-950
                  dark:text-white
                "
              >
                {step.num}
              </div>

              <h3 className="mt-5 text-base font-semibold text-neutral-900 dark:text-white">
                {step.title}
              </h3>

              <p className="mx-auto mt-2 max-w-[220px] text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
