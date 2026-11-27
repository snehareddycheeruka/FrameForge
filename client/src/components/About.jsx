export default function About() {
  return (
    <section
      id="about"
      className="bg-white px-4 py-20 dark:bg-neutral-950"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
            About FrameForge
          </h2>

          <p className="mt-4 text-neutral-600 dark:text-neutral-400">
            FrameForge is a web application that turns two still images into
            smooth, fluid video using Google&apos;s FILM (Frame Interpolation
            for Large Motion) model. Built for creators, researchers, and
            anyone who wants to explore motion synthesis without setting up a
            local GPU environment.
          </p>

          <p className="mt-4 text-neutral-600 dark:text-neutral-400">
            The FILM model uses recursive frame interpolation to generate
            intermediate frames between your start and end images, producing
            natural-looking motion even for large displacements. FrameForge
            connects your browser to a Colab GPU backend, handles
            authentication and job history, and delivers downloadable MP4
            output.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
          <img
            src="/assets/about.png"
            alt="Illustration of AI video frame interpolation showing a dog moving through intermediate frames"
            className="aspect-[4/3] h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}