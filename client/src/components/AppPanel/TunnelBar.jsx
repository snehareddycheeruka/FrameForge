import { useState } from 'react';

export default function TunnelBar({ connected, onConnectionChange }) {
  const [url, setUrl] = useState('');
  const [checking, setChecking] = useState(false);

  async function handleCheck() {
    if (!url.trim()) return;
    setChecking(true);
    try {
      await fetch('/set-tunnel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ url: url.trim() }),
      });
      const res = await fetch('/health', { credentials: 'include' });
      const data = await res.json();
      onConnectionChange(data.status === 'ok');
    } catch {
      onConnectionChange(false);
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200">
        Make sure Colab is set to GPU runtime (Runtime → Change runtime type → T4 GPU)
      </div>
      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">
        Colab ngrok tunnel URL
      </label>
      <div className="flex gap-2">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://xxxx.ngrok-free.app"
          className="flex-1 rounded-md border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-600 dark:bg-neutral-800 dark:text-white"
        />
        <button
          type="button"
          onClick={handleCheck}
          disabled={checking || !url.trim()}
          className="rounded-md bg-neutral-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700 disabled:opacity-50 dark:bg-neutral-200 dark:text-neutral-900"
        >
          {checking ? '…' : 'Check'}
        </button>
        <span
          className={`mt-2.5 h-3 w-3 flex-shrink-0 rounded-full ${
            connected === null
              ? 'bg-neutral-300'
              : connected
                ? 'bg-success'
                : 'bg-danger'
          }`}
          title={connected ? 'Connected' : connected === false ? 'Unreachable' : 'Not checked'}
        />
      </div>
    </div>
  );
}
