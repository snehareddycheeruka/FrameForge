import { useState, useCallback, useRef, useEffect } from 'react';

const STATUS_MESSAGES = [
  'Sending to Colab…',
  'Running FILM model…',
  'Fetching video…',
];

export default function useInterpolate() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [videoUrl, setVideoUrl] = useState(null);
  const urlRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const setBlobUrl = useCallback((blob) => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    const url = URL.createObjectURL(blob);
    urlRef.current = url;
    setVideoUrl(url);
  }, []);

  const interpolate = useCallback(async ({ frame1, frame2, times, fps }) => {
    setLoading(true);
    setError(null);
    setStatus(STATUS_MESSAGES[0]);

    let msgIdx = 0;
    intervalRef.current = setInterval(() => {
      msgIdx = Math.min(msgIdx + 1, STATUS_MESSAGES.length - 1);
      setStatus(STATUS_MESSAGES[msgIdx]);
    }, 8000);

    try {
      const formData = new FormData();
      formData.append('frame1', frame1);
      formData.append('frame2', frame2);
      formData.append('times', String(times));
      formData.append('fps', String(fps));

      const res = await fetch('/interpolate', {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      setStatus('Fetching video…');
      const blob = await res.blob();
      setBlobUrl(blob);
      setStatus('');
      return blob;
    } catch (err) {
      setError(err.message || 'Interpolation failed');
      setStatus('');
      throw err;
    } finally {
      clearInterval(intervalRef.current);
      setLoading(false);
    }
  }, [setBlobUrl]);

  const loadVideoFromJob = useCallback(async (jobId) => {
    setError(null);
    try {
      const res = await fetch(`/video/${jobId}`, { credentials: 'include' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to load video');
      }
      const blob = await res.blob();
      setBlobUrl(blob);
    } catch (err) {
      setError(err.message);
    }
  }, [setBlobUrl]);

  return { interpolate, loadVideoFromJob, status, loading, error, videoUrl, setError };
}
