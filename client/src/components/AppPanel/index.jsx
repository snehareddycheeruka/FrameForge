import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import useInterpolate from '../../hooks/useInterpolate';
import TunnelBar from './TunnelBar';
import UploadZones from './UploadZones';
import SettingsRow from './SettingsRow';
import RunButton from './RunButton';
import VideoResult from './VideoResult';
import HistoryPanel from './HistoryPanel';

export default function AppPanel() {
  const { user } = useAuth();

  const {
    interpolate,
    loadVideoFromJob,
    status,
    loading,
    error,
    videoUrl,
  } = useInterpolate();

  const [tunnelConnected, setTunnelConnected] = useState(null);

  const [files, setFiles] = useState({
    frame1: null,
    frame2: null,
    valid: false,
  });

  const [dimensionError, setDimensionError] = useState(null);
  const [times, setTimes] = useState(6);
  const [fps, setFps] = useState(30);
  const [jobs, setJobs] = useState([]);

  const fetchHistory = useCallback(async () => {
    try {
      const res = await fetch('/history', {
        credentials: 'include',
      });

      if (res.ok) {
        const data = await res.json();
        setJobs(data.jobs || []);
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchHistory();
    }
  }, [user, fetchHistory]);

  const handleFilesChange = useCallback((data) => {
    setFiles(data);
  }, []);

  async function handleRun() {
    if (!files.frame1 || !files.frame2 || dimensionError) {
      return;
    }

    try {
      await interpolate({
        frame1: files.frame1,
        frame2: files.frame2,
        times,
        fps,
      });

      fetchHistory();
    } catch {
      fetchHistory();
    }
  }

  if (!user) return null;

  const canRun =
    files.valid &&
    !dimensionError &&
    tunnelConnected === true;

  return (
    <section
      id="app"
      className="
        relative overflow-hidden
        bg-white px-4 py-24 text-neutral-900
        dark:bg-neutral-950 dark:text-white
      "
    >
      {/* Background glow */}
      <div
        className="
          pointer-events-none absolute left-1/2 top-24
          h-96 w-96 -translate-x-1/2 rounded-full
          bg-purple-100/60 blur-3xl
          dark:bg-purple-600/10
        "
      />

      <div className="relative mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-10 text-center">

          <div
            className="
              mb-4 inline-flex items-center gap-2 rounded-full
              border border-purple-200 bg-purple-50
              px-3 py-1.5 text-xs font-medium text-purple-700
              dark:border-purple-500/20
              dark:bg-purple-500/10
              dark:text-purple-300
            "
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                tunnelConnected === true
                  ? 'bg-green-500 dark:bg-green-400'
                  : tunnelConnected === false
                    ? 'bg-red-500 dark:bg-red-400'
                    : 'bg-yellow-500 dark:bg-yellow-400'
              }`}
            />

            Frame interpolation studio
          </div>

          <h2
            className="
              text-3xl font-bold tracking-tight
              text-neutral-900
              dark:text-white
              sm:text-4xl
            "
          >
            Create your motion
          </h2>

          <p
            className="
              mx-auto mt-3 max-w-2xl
              text-sm leading-6 text-neutral-600
              dark:text-neutral-400
              sm:text-base
            "
          >
            Upload a starting frame and an ending frame.
            FrameForge generates the motion between them using
            Google&apos;s FILM model.
          </p>
        </div>

        {/* Studio */}
        <div
          className="
            rounded-2xl
            border border-neutral-200
            bg-white
            p-5
            shadow-xl shadow-neutral-200/60
            dark:border-white/10
            dark:bg-neutral-900/90
            dark:shadow-purple-950/20
            sm:p-8
          "
        >

          {/* Colab connection */}
          <div className="mb-8">
            <TunnelBar
              connected={tunnelConnected}
              onConnectionChange={setTunnelConnected}
            />
          </div>

          {/* Source frames */}
          <div
            className="
              rounded-xl
              border border-neutral-200
              bg-neutral-50
              p-5
              dark:border-white/10
              dark:bg-white/[0.025]
              sm:p-6
            "
          >

            <div className="mb-5">
              <h3
                className="
                  text-base font-semibold
                  text-neutral-900
                  dark:text-white
                "
              >
                Source frames
              </h3>

              <p
                className="
                  mt-1 text-xs
                  text-neutral-500
                  dark:text-neutral-500
                  sm:text-sm
                "
              >
                Upload the starting frame and ending frame.
              </p>
            </div>

            <UploadZones
              onFilesChange={handleFilesChange}
              onDimensionError={setDimensionError}
            />

            {dimensionError && (
              <div
                className="
                  mt-4 rounded-lg
                  border border-red-200
                  bg-red-50
                  px-3 py-2
                  text-xs text-red-600
                  dark:border-red-500/20
                  dark:bg-red-500/10
                  dark:text-red-300
                "
              >
                {dimensionError}
              </div>
            )}
          </div>

          {/* Motion settings */}
          <div
            className="
              mt-6 rounded-xl
              border border-neutral-200
              bg-neutral-50
              p-5
              dark:border-white/10
              dark:bg-white/[0.025]
              sm:p-6
            "
          >

            <div className="mb-5">
              <h3
                className="
                  text-base font-semibold
                  text-neutral-900
                  dark:text-white
                "
              >
                Motion settings
              </h3>

              <p
                className="
                  mt-1 text-xs
                  text-neutral-500
                  dark:text-neutral-500
                  sm:text-sm
                "
              >
                Choose how many frames to generate and the output frame rate.
              </p>
            </div>

            <SettingsRow
              times={times}
              fps={fps}
              onTimesChange={setTimes}
              onFpsChange={setFps}
            />
          </div>

          {/* Generate button */}
          <div
            className="
              mt-6 rounded-xl
              border border-purple-200
              bg-purple-50
              p-5
              dark:border-purple-500/20
              dark:bg-purple-500/[0.06]
              sm:p-6
            "
          >

            <div className="mb-4">
              <h3
                className="
                  text-base font-semibold
                  text-neutral-900
                  dark:text-white
                "
              >
                Ready to generate?
              </h3>

              <p
                className="
                  mt-1 text-xs
                  text-neutral-600
                  dark:text-neutral-400
                  sm:text-sm
                "
              >
                Your video will be generated on the connected GPU.
              </p>
            </div>

            <RunButton
              disabled={!canRun}
              loading={loading}
              status={status}
              onRun={handleRun}
            />
          </div>

          {/* Preview */}
          <div
            className="
              mt-8 border-t
              border-neutral-200
              pt-8
              dark:border-white/10
            "
          >

            <div className="mb-5">
              <h3
                className="
                  text-base font-semibold
                  text-neutral-900
                  dark:text-white
                "
              >
                Preview
              </h3>

              <p
                className="
                  mt-1 text-xs
                  text-neutral-500
                  dark:text-neutral-500
                  sm:text-sm
                "
              >
                Your generated video will appear here.
              </p>
            </div>

            <div
              className="
                flex min-h-[360px]
                items-center justify-center
                overflow-hidden rounded-xl
                border border-neutral-200
                bg-neutral-50
                dark:border-white/10
                dark:bg-black/40
                sm:min-h-[440px]
              "
            >

              {videoUrl ? (
                <div className="w-full p-4 sm:p-6">
                  <VideoResult
                    videoUrl={videoUrl}
                    error={error}
                  />
                </div>
              ) : (
                <div className="px-6 text-center">

                  <div
                    className="
                      mx-auto flex h-16 w-16
                      items-center justify-center
                      rounded-full
                      border border-purple-200
                      bg-purple-50
                      text-2xl text-purple-600
                      dark:border-purple-500/20
                      dark:bg-purple-500/10
                      dark:text-purple-300
                    "
                  >
                    ✦
                  </div>

                  <p
                    className="
                      mt-5 text-sm font-medium
                      text-neutral-700
                      dark:text-neutral-300
                    "
                  >
                    Your video will appear here
                  </p>

                  <p
                    className="
                      mx-auto mt-2 max-w-sm
                      text-xs leading-5
                      text-neutral-500
                    "
                  >
                    Upload two frames and generate an interpolation
                    to preview your result.
                  </p>

                </div>
              )}

            </div>

            {error && !videoUrl && (
              <div
                className="
                  mt-4 rounded-lg
                  border border-red-200
                  bg-red-50
                  px-3 py-2
                  text-xs text-red-600
                  dark:border-red-500/20
                  dark:bg-red-500/10
                  dark:text-red-300
                "
              >
                {error}
              </div>
            )}
          </div>

          {/* History */}
          <div
            className="
              mt-8 border-t
              border-neutral-200
              pt-8
              dark:border-white/10
            "
          >

            <div className="mb-4">
              <h3
                className="
                  text-base font-semibold
                  text-neutral-900
                  dark:text-white
                "
              >
                Recent generations
              </h3>

              <p
                className="
                  mt-1 text-xs
                  text-neutral-500
                  dark:text-neutral-500
                  sm:text-sm
                "
              >
                Previously generated videos from your account.
              </p>
            </div>

            <HistoryPanel
              jobs={jobs}
              onPlay={loadVideoFromJob}
            />

          </div>

        </div>
      </div>
    </section>
  );
}
