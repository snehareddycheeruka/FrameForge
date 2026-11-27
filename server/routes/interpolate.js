import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import sizeOf from 'image-size';
import Job from '../models/Job.js';
import requireAuth from '../middleware/requireAuth.js';
import { getTunnelUrl } from '../config/tunnel.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsRoot = path.join(__dirname, '..', 'uploads');
const COLAB_TIMEOUT = 600_000;

const storage = multer.diskStorage({
  destination(req, _file, cb) {
    const dir = path.join(uploadsRoot, req.user.id);
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename(_req, file, cb) {
    const ext = path.extname(file.originalname) || '.png';
    cb(null, `${Date.now()}-${file.fieldname}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

const router = Router();

function getImageDimensions(filePath) {
  const dimensions = sizeOf(filePath);
  return { width: dimensions.width, height: dimensions.height };
}

router.post('/', requireAuth, upload.fields([
  { name: 'frame1', maxCount: 1 },
  { name: 'frame2', maxCount: 1 },
]), async (req, res) => {
  let job = null;
  try {
    const frame1File = req.files?.frame1?.[0];
    const frame2File = req.files?.frame2?.[0];
    if (!frame1File || !frame2File) {
      return res.status(400).json({ error: 'Both frame1 and frame2 are required' });
    }

    const dim1 = getImageDimensions(frame1File.path);
    const dim2 = getImageDimensions(frame2File.path);
    if (dim1.width !== dim2.width || dim1.height !== dim2.height) {
      fs.unlinkSync(frame1File.path);
      fs.unlinkSync(frame2File.path);
      return res.status(400).json({
        error: `Image dimensions must match. Frame 1: ${dim1.width}×${dim1.height}, Frame 2: ${dim2.width}×${dim2.height}`,
      });
    }

    const times = parseInt(req.body.times, 10) || 6;
    const fps = parseInt(req.body.fps, 10) || 30;
    const frameCount = Math.pow(2, times) + 1;

    const tunnelUrl = getTunnelUrl();
    if (!tunnelUrl) {
      return res.status(400).json({ error: 'Colab tunnel URL not configured' });
    }

    job = await Job.create({
      userId: req.user.id,
      frame1Path: frame1File.path,
      frame2Path: frame2File.path,
      times,
      fps,
      frameCount,
      status: 'pending',
    });

    job.status = 'processing';
    await job.save();

    const formData = new FormData();
    const f1Buffer = fs.readFileSync(frame1File.path);
    const f2Buffer = fs.readFileSync(frame2File.path);
    formData.append('frame1', new Blob([f1Buffer]), path.basename(frame1File.path));
    formData.append('frame2', new Blob([f2Buffer]), path.basename(frame2File.path));
    formData.append('times_to_interpolate', String(times));
    formData.append('fps', String(fps));

    console.log('[FrameForge] Interpolation request received');
    console.log('[FrameForge] Sending request to:', `${tunnelUrl}/run`);

    const colabResponse = await fetch(`${tunnelUrl}/run`, {
      method: 'POST',
      body: formData,
      signal: AbortSignal.timeout(COLAB_TIMEOUT),
    });

    console.log('[Colab] Response status:', colabResponse.status);
    console.log('[Colab] Content type:', colabResponse.headers.get('content-type'));

    if (!colabResponse.ok) {
      const errText = await colabResponse.text().catch(() => 'Unknown error');
      console.error('[Colab] Error response:', errText);
      job.status = 'error';
      job.errorMsg = `Colab error: ${colabResponse.status} — ${errText.slice(0, 200)}`;
      job.completedAt = new Date();
      await job.save();
      return res.status(502).json({ error: job.errorMsg });
    }

    const videoBuffer = Buffer.from(await colabResponse.arrayBuffer());
    const outputPath = path.join(uploadsRoot, req.user.id, `${job._id}-output.mp4`);
    fs.writeFileSync(outputPath, videoBuffer);

    job.outputPath = outputPath;
    job.status = 'done';
    job.completedAt = new Date();
    await job.save();

    res.setHeader('Content-Type', 'video/mp4');
    res.setHeader('Content-Disposition', 'attachment; filename="interpolated.mp4"');
    res.setHeader('X-Job-Id', job._id.toString());
    res.send(videoBuffer);
  } catch (err) {
    console.error('Interpolate error:', err);
    if (job) {
      job.status = 'error';
      job.errorMsg = err.message || 'Interpolation failed';
      job.completedAt = new Date();
      await job.save();
    }
    const status = err.name === 'TimeoutError' ? 504 : 500;
    res.status(status).json({ error: err.message || 'Interpolation failed' });
  }
});

export default router;
