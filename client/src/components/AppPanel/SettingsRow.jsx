export default function SettingsRow({ times, fps, onTimesChange, onFpsChange }) {
  const frameCount = Math.pow(2, times) + 1;

  return (
    <div className="space-y-4">
      <div>
        <label className="flex items-center justify-between text-sm font-medium text-neutral-700 dark:text-neutral-300">
          <span>Times to interpolate</span>
          <span className="text-accent dark:text-accent-dark">
            2<sup>{times}</sup> + 1 = {frameCount} frames
          </span>
        </label>
        <input
          type="range"
          min={1}
          max={8}
          value={times}
          onChange={(e) => onTimesChange(Number(e.target.value))}
          className="mt-2 w-full accent-accent"
        />
        <div className="mt-1 flex justify-between text-xs text-neutral-500">
          <span>1 (3 frames)</span>
          <span>8 (257 frames)</span>
        </div>
      </div>

      <div>
        <label htmlFor="fps" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">
          FPS
        </label>
        <select
          id="fps"
          value={fps}
          onChange={(e) => onFpsChange(Number(e.target.value))}
          className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-600 dark:bg-neutral-800 dark:text-white"
        >
          <option value={12}>12 fps</option>
          <option value={24}>24 fps</option>
          <option value={30}>30 fps</option>
          <option value={60}>60 fps</option>
        </select>
      </div>
    </div>
  );
}
