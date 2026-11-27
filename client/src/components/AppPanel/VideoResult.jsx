export default function VideoResult({ videoUrl, error }) {
  function handleDownload() {
    if (!videoUrl) return;
    const a = document.createElement('a');
    a.href = videoUrl;
    a.download = 'interpolated.mp4';
    a.click();
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Result</h3>
      {error && (
        <div className="rounded-md border border-danger/30 bg-red-50 px-3 py-2 text-sm text-danger dark:bg-red-950/30">
          {error}
        </div>
      )}
      {videoUrl ? (
        <>
          <video
            src={videoUrl}
            autoPlay
            loop
            controls
            className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700"
          />
          <button
            type="button"
            onClick={handleDownload}
            className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium transition hover:bg-neutral-50 dark:border-neutral-600 dark:hover:bg-neutral-800"
          >
            Download MP4
          </button>
        </>
      ) : (
        <div className="flex aspect-video items-center justify-center rounded-lg border-2 border-dashed border-neutral-300 bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800">
          <p className="text-sm italic text-neutral-500">Your interpolated video will appear here</p>
        </div>
      )}
    </div>
  );
}
