/**
 * Media upload - files shared during meetings stored in S3 media/ folder.
 */

import express, { Request, Response } from 'express';
import multer from 'multer';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import path from 'path';
import { success, error } from '../middleware/responseFormat';

const router = express.Router();

const bucket = process.env.S3_BUCKET || process.env.RECORDING_S3_BUCKET || '';
const region = process.env.S3_REGION || process.env.RECORDING_S3_REGION || 'us-east-1';
const accessKey = process.env.S3_ACCESS_KEY || process.env.RECORDING_S3_ACCESS_KEY || '';
const secretKey = process.env.S3_SECRET_KEY || process.env.RECORDING_S3_SECRET_KEY || '';
const mediaPrefix = process.env.S3_MEDIA_PREFIX || 'media';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
});

// POST /api/livekit/media/upload - legacy
// POST /api/v1/media/upload - v1 (requires API key - add via v1 router)
router.post('/upload', upload.single('file'), async (req: Request, res: Response) => {
  try {
    if (!bucket || !accessKey || !secretKey) {
      return error(res, 'MEDIA_NOT_CONFIGURED', 'S3 not configured. Set S3_BUCKET, S3_ACCESS_KEY, S3_SECRET_KEY.', 503);
    }
    if (!req.file) {
      return error(res, 'VALIDATION_ERROR', 'File required. Use form field "file".', 400);
    }
    const roomName = (req.body.roomName || req.body.room || 'default').trim();
    const safeName = req.file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    const key = `${mediaPrefix}/${roomName}/${Date.now()}-${safeName}`;

    const client = new S3Client({
      region,
      credentials: { accessKeyId: accessKey, secretAccessKey: secretKey },
    });
    await client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
      })
    );

    const baseUrl = process.env.S3_PUBLIC_URL || process.env.FRONTEND_URL || '';
    const fileUrl = baseUrl ? `${baseUrl.replace(/\/$/, '')}/${key}` : `s3://${bucket}/${key}`;
    return success(res, { key, roomName, url: fileUrl }, 201);
  } catch (err) {
    return error(res, 'UPLOAD_ERROR', (err as Error).message, 500);
  }
});

export default router;
