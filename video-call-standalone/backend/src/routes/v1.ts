/**
 * Video Call Platform API v1
 * Clean, consistent APIs for integrators - similar to LiveKit-style integration.
 *
 * Base URL: /api/v1
 * Auth: X-API-Key or Authorization: Bearer <api_key>
 */

import express, { Request, Response } from 'express';
import {
  AccessToken,
  RoomServiceClient,
  EgressClient,
  EncodedFileOutput,
  S3Upload,
  EncodingOptionsPreset,
} from 'livekit-server-sdk';
import { apiKeyAuth } from '../middleware/apiKey';
import { success, error } from '../middleware/responseFormat';
import mediaRoutes from './media';

const router = express.Router();

// Apply API key auth to all v1 routes
router.use(apiKeyAuth);

const apiKey = () => process.env.LIVEKIT_API_KEY || '';
const apiSecret = () => process.env.LIVEKIT_API_SECRET || '';
const livekitUrl = () => process.env.LIVEKIT_URL || '';

function livekitHost(): string {
  return livekitUrl().replace(/^wss?:\/\//, 'https://').replace(/^https:\/\//, 'https://');
}

const breakoutRoomsMap = new Map<string, string[]>();

// ---------------------------------------------------------------------------
// TOKENS - For joining participants
// ---------------------------------------------------------------------------

/**
 * POST /api/v1/tokens/guest
 * Create a join token for a participant (no auth required for end-user).
 * Integrators call this from their backend when a user wants to join.
 */
router.post('/tokens/guest', async (req: Request, res: Response) => {
  try {
    if (!livekitUrl() || !apiKey() || !apiSecret()) {
      return error(res, 'LIVEKIT_NOT_CONFIGURED', 'Set LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET in .env', 503);
    }
    const { roomName, participantName, metadata } = req.body;
    if (!roomName || !participantName) {
      return error(res, 'VALIDATION_ERROR', 'roomName and participantName are required', 400, {
        required: ['roomName', 'participantName'],
      });
    }
    const identity = `guest-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const at = new AccessToken(apiKey(), apiSecret(), {
      identity,
      name: String(participantName).trim(),
      metadata: metadata ? JSON.stringify(metadata) : undefined,
    });
    at.addGrant({
      room: String(roomName).trim(),
      roomJoin: true,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });
    const token = await at.toJwt();
    return success(res, {
      token,
      url: livekitUrl(),
      roomName: String(roomName).trim(),
      identity,
    });
  } catch (err) {
    return error(res, 'TOKEN_ERROR', (err as Error).message, 500);
  }
});

// ---------------------------------------------------------------------------
// ROOMS
// ---------------------------------------------------------------------------

/**
 * POST /api/v1/rooms
 * Create a new room. Optional: set maxParticipants, emptyTimeout.
 */
router.post('/rooms', async (req: Request, res: Response) => {
  try {
    const { name, maxParticipants = 50, emptyTimeout = 600 } = req.body;
    if (!name) {
      return error(res, 'VALIDATION_ERROR', 'name is required', 400, { required: ['name'] });
    }
    const host = livekitHost();
    const svc = new RoomServiceClient(host, apiKey(), apiSecret());
    const room = await svc.createRoom({
      name: String(name).trim(),
      emptyTimeout,
      maxParticipants: Math.min(Math.max(Number(maxParticipants) || 50, 1), 100),
    });
    return success(res, { room: { name: room.name, sid: room.sid } }, 201);
  } catch (err) {
    return error(res, 'ROOM_ERROR', (err as Error).message, 500);
  }
});

/**
 * GET /api/v1/rooms/:roomName/participants
 * List participants in a room.
 */
router.get('/rooms/:roomName/participants', async (req: Request, res: Response) => {
  try {
    const { roomName } = req.params;
    const host = livekitHost();
    const svc = new RoomServiceClient(host, apiKey(), apiSecret());
    const participants = await svc.listParticipants(roomName);
    return success(res, {
      participants: participants.map((p) => ({
        identity: p.identity,
        name: p.name,
        sid: p.sid,
      })),
    });
  } catch (err) {
    return error(res, 'ROOM_ERROR', (err as Error).message, 500);
  }
});

// ---------------------------------------------------------------------------
// RECORDINGS
// ---------------------------------------------------------------------------

/**
 * POST /api/v1/rooms/:roomName/recording/start
 * Start room recording (requires S3 config).
 */
router.post('/rooms/:roomName/recording/start', async (req: Request, res: Response) => {
  try {
    const { roomName } = req.params;
    const bucket = process.env.RECORDING_S3_BUCKET;
    const region = process.env.RECORDING_S3_REGION || 'us-east-1';
    const s3AccessKey = process.env.RECORDING_S3_ACCESS_KEY;
    const s3Secret = process.env.RECORDING_S3_SECRET_KEY;
    if (!bucket || !s3AccessKey || !s3Secret) {
      return error(res, 'RECORDING_NOT_CONFIGURED', 'Recording is not configured. Set S3 credentials.', 503);
    }
    const host = livekitHost();
    const egressClient = new EgressClient(host, apiKey(), apiSecret());
    const prefix = process.env.S3_RECORDINGS_PREFIX || 'recordings';
    const filepath = `${prefix}/${roomName}/${Date.now()}.mp4`;
    const fileOutput = new EncodedFileOutput({
      filepath,
      output: {
        case: 's3',
        value: new S3Upload({
          accessKey: s3AccessKey,
          secret: s3Secret,
          bucket,
          region,
        }),
      },
    });
    const info = await egressClient.startRoomCompositeEgress(roomName, fileOutput, {
      layout: 'grid',
      encodingOptions: EncodingOptionsPreset.H264_720P_30,
    });
    return success(res, { egressId: info.egressId, status: info.status }, 201);
  } catch (err) {
    return error(res, 'RECORDING_ERROR', (err as Error).message, 500);
  }
});

/**
 * POST /api/v1/recording/stop
 * Stop an active recording.
 */
router.post('/recording/stop', async (req: Request, res: Response) => {
  try {
    const { egressId } = req.body;
    if (!egressId) {
      return error(res, 'VALIDATION_ERROR', 'egressId is required', 400, { required: ['egressId'] });
    }
    const host = livekitHost();
    const egressClient = new EgressClient(host, apiKey(), apiSecret());
    const info = await egressClient.stopEgress(egressId);
    return success(res, { egressId: info.egressId, status: info.status });
  } catch (err) {
    return error(res, 'RECORDING_ERROR', (err as Error).message, 500);
  }
});

// ---------------------------------------------------------------------------
// BREAKOUT ROOMS
// ---------------------------------------------------------------------------

/**
 * POST /api/v1/rooms/:roomName/breakout
 * Create breakout rooms.
 */
router.post('/rooms/:roomName/breakout', async (req: Request, res: Response) => {
  try {
    const { roomName } = req.params;
    const count = Math.min(Math.max(Number(req.body.count) || 2, 1), 20);
    const host = livekitHost();
    const svc = new RoomServiceClient(host, apiKey(), apiSecret());
    const names: string[] = [];
    for (let i = 1; i <= count; i++) {
      const name = `${roomName}-breakout-${i}`;
      await svc.createRoom({ name, emptyTimeout: 600, maxParticipants: 20 });
      names.push(name);
    }
    breakoutRoomsMap.set(roomName, [...(breakoutRoomsMap.get(roomName) || []), ...names]);
    const baseUrl = process.env.FRONTEND_URL || '';
    const rooms = names.map((name) => ({
      name,
      joinUrl: `${baseUrl}?room=${encodeURIComponent(name)}`,
    }));
    return success(res, { rooms }, 201);
  } catch (err) {
    return error(res, 'BREAKOUT_ERROR', (err as Error).message, 500);
  }
});

router.use('/media', mediaRoutes);

/**
 * GET /api/v1/rooms/:roomName/breakout
 * List breakout rooms for a room.
 */
router.get('/rooms/:roomName/breakout', (req: Request, res: Response) => {
  const { roomName } = req.params;
  const names = breakoutRoomsMap.get(roomName) || [];
  const baseUrl = process.env.FRONTEND_URL || '';
  return success(res, {
    rooms: names.map((name) => ({
      name,
      joinUrl: `${baseUrl}?room=${encodeURIComponent(name)}`,
    })),
  });
});

export default router;
