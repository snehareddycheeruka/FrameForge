const ITEMS = [
  '65 frames from 2 images',
  'GPU-accelerated',
  '30fps output',
  'FILM model by Google',
  'Recursive interpolation',
  'Download MP4',
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className="overflow-hidden border-y border-neutral-200 bg-accentbg py-3 dark:border-neutral-700 dark:bg-accentbg-dark">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="mx-6 inline-flex items-center gap-2 text-sm font-medium text-accent dark:text-accent-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-accent dark:bg-accent-dark" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
