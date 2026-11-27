import { useCallback, useEffect, useRef, useState } from 'react';

function DropZone({ label, file, preview, onFileSelect }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f?.type.startsWith('image/')) onFileSelect(f);
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      className={`flex h-40 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition ${
        dragOver
          ? 'border-accent bg-accentbg dark:border-accent-dark dark:bg-accentbg-dark'
          : 'border-neutral-300 bg-neutral-50 dark:border-neutral-600 dark:bg-neutral-800'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFileSelect(f);
        }}
      />
      {preview ? (
        <img src={preview} alt={label} className="max-h-32 max-w-full rounded object-contain" />
      ) : (
        <>
          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">{label}</span>
          <span className="mt-1 text-xs text-neutral-500">Drop image or click to browse</span>
        </>
      )}
    </div>
  );
}

export default function UploadZones({ onFilesChange, onDimensionError }) {
  const [frame1, setFrame1] = useState(null);
  const [frame2, setFrame2] = useState(null);
  const [preview1, setPreview1] = useState(null);
  const [preview2, setPreview2] = useState(null);
  const canvas1Ref = useRef(null);
  const canvas2Ref = useRef(null);

  const checkDimensions = useCallback(() => {
    if (!frame1 || !frame2) {
      onDimensionError(null);
      return;
    }

    const img1 = new Image();
    const img2 = new Image();
    let loaded = 0;

    function onLoad() {
      loaded += 1;
      if (loaded < 2) return;

      const c1 = canvas1Ref.current;
      const c2 = canvas2Ref.current;
      c1.width = img1.naturalWidth;
      c1.height = img1.naturalHeight;
      c2.width = img2.naturalWidth;
      c2.height = img2.naturalHeight;
      c1.getContext('2d').drawImage(img1, 0, 0);
      c2.getContext('2d').drawImage(img2, 0, 0);

      if (img1.naturalWidth !== img2.naturalWidth || img1.naturalHeight !== img2.naturalHeight) {
        onDimensionError(
          `Images must have the same resolution (${img1.naturalWidth}×${img1.naturalHeight} vs ${img2.naturalWidth}×${img2.naturalHeight})`,
        );
        onFilesChange({ frame1, frame2, valid: false });
      } else {
        onDimensionError(null);
        onFilesChange({ frame1, frame2, valid: true });
      }
    }

    img1.onload = onLoad;
    img2.onload = onLoad;
    img1.src = preview1;
    img2.src = preview2;
  }, [frame1, frame2, preview1, preview2, onDimensionError, onFilesChange]);

  useEffect(() => {
    if (frame1 && frame2) checkDimensions();
    else onFilesChange({ frame1: null, frame2: null, valid: false });
  }, [frame1, frame2, checkDimensions, onFilesChange]);

  function selectFrame1(f) {
    setFrame1(f);
    setPreview1(URL.createObjectURL(f));
  }

  function selectFrame2(f) {
    setFrame2(f);
    setPreview2(URL.createObjectURL(f));
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <DropZone label="Frame 1" file={frame1} preview={preview1} onFileSelect={selectFrame1} />
        <DropZone label="Frame 2" file={frame2} preview={preview2} onFileSelect={selectFrame2} />
      </div>
      <canvas ref={canvas1Ref} className="hidden" />
      <canvas ref={canvas2Ref} className="hidden" />
    </div>
  );
}
