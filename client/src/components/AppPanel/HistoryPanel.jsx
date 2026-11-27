const STATUS_COLORS = {
  done: 'bg-success/15 text-success',
  error: 'bg-danger/15 text-danger',
  processing: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  pending: 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400',
};

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function HistoryPanel({ jobs, onPlay }) {
  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Your last 5 jobs</h3>
      {jobs.length === 0 ? (
        <p className="mt-2 text-sm text-neutral-500">No jobs yet. Run your first interpolation!</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {jobs.map((job) => (
            <li
              key={job._id}
              className="flex items-center justify-between rounded-md border border-neutral-200 px-3 py-2 text-sm dark:border-neutral-700"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-neutral-700 dark:text-neutral-300">
                  {formatDate(job.createdAt)}
                </p>
                <p className="text-xs text-neutral-500">
                  {job.frameCount ?? '—'} frames · {job.fps} fps
                </p>
              </div>
              <span
                className={`mx-2 rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_COLORS[job.status] || STATUS_COLORS.pending}`}
              >
                {job.status}
              </span>
              {job.status === 'done' && (
                <button
                  type="button"
                  onClick={() => onPlay(job._id)}
                  className="rounded-md bg-accent px-3 py-1 text-xs font-medium text-white hover:opacity-90"
                >
                  Play
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
