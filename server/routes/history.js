import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import Job from '../models/Job.js';
import requireAuth from '../middleware/requireAuth.js';
import { getTunnelUrl, setTunnelUrl } from '../config/tunnel.js';

const router = Router();
const COLAB_TIMEOUT = 180_000;

router.get('/history', requireAuth, async (req, res) => {
  try {
    const jobs = await Job.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('-frame1Path -frame2Path -outputPath');
    res.json({ jobs });
  } catch (err) {
    console.error('History error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/video/:jobId', requireAuth, async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    if (job.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    if (job.status !== 'done' || !job.outputPath) {
      return res.status(404).json({ error: 'Video not available' });
    }
    if (!fs.existsSync(job.outputPath)) {
      return res.status(404).json({ error: 'Video file missing' });
    }
    res.setHeader('Content-Type', 'video/mp4');
    fs.createReadStream(job.outputPath).pipe(res);
  } catch (err) {
    console.error('Video stream error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/set-tunnel', requireAuth, (req, res) => {
  const { url } = req.body;
  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'Tunnel URL is required' });
  }
  setTunnelUrl(url.trim());
  res.json({ url: getTunnelUrl() });
});

router.get('/health', async (_req, res) => {
  const tunnelUrl = getTunnelUrl();
  if (!tunnelUrl) {
    return res.json({ status: 'error', message: 'No Colab tunnel URL configured' });
  }
  try {
    const response = await fetch(`${tunnelUrl}/health`, {
      signal: AbortSignal.timeout(COLAB_TIMEOUT),
    });
    if (response.ok) {
      const data = await response.json();
      return res.json({ status: 'ok', colab: data });
    }
    res.json({ status: 'error', message: `Colab returned ${response.status}` });
  } catch (err) {
    res.json({ status: 'error', message: err.message || 'Colab unreachable' });
  }
});

export default router;
