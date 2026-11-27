import { useState } from 'react';

const FAQ = [
  {
    q: 'How do I set up the Colab backend?',
    a: 'Open colab_server.ipynb in Google Colab, set the runtime to T4 GPU, and run the cell. Copy the ngrok tunnel URL printed in the output and paste it into the Tunnel URL field in the app panel, then click Check.',
  },
  {
    q: 'What image formats are supported?',
    a: 'Any common image format supported by your browser — PNG, JPEG, WebP, etc. Both frames must be the same resolution.',
  },
  {
    q: 'Why do both images need the same resolution?',
    a: 'The FILM model expects two input tensors of identical spatial dimensions. Mismatched sizes would produce incorrect or failed interpolation.',
  },
  {
    q: 'How many frames will my video have?',
    a: 'With N times to interpolate, you get 2^N + 1 total frames. For example, 6 levels yields 65 frames, and 8 levels yields 257 frames.',
  },
  {
    q: 'How long does interpolation take?',
    a: 'Typically under 2 minutes on a Colab T4 GPU, depending on image resolution and interpolation depth. Higher depth and larger images take longer.',
  },
  {
    q: 'Is my data stored permanently?',
    a: 'Your last 5 jobs are stored on the server with associated frame and video files. Older jobs are not automatically deleted but only the 5 most recent appear in history.',
  },
];

function Chevron({ open }) {
  return (
    <svg
      className={`h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export default function Docs() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section id="docs" className="px-4 py-20 bg-neutral-50 dark:bg-neutral-950">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-bold text-neutral-900 dark:text-white">
          Documentation
        </h2>
        <div className="mt-12 space-y-2">
          {FAQ.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-lg border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-900"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : idx)}
                  className="flex w-full items-center justify-between px-4 py-4 text-left font-medium text-neutral-900 dark:text-white"
                >
                  {item.q}
                  <Chevron open={open} />
                </button>
                <div
                  className="transition-all duration-300 ease-in-out"
                  style={{ maxHeight: open ? '400px' : '0px' }}
                >
                  <p className="px-4 pb-4 text-sm text-neutral-600 dark:text-neutral-400">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
