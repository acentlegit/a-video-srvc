import express, { Response } from 'express';
import {
  AccessToken,
  RoomServiceClient,
  EgressClient,
  EncodedFileOutput,
  S3Upload,
  EncodingOptionsPreset,
} from 'livekit-server-sdk';

const router = express.Router();

const apiKey = () => process.env.LIVEKIT_API_KEY || '';
const apiSecret = () => process.env.LIVEKIT_API_SECRET || '';
const livekitUrl = () => process.env.LIVEKIT_URL || '';

function livekitHost(): string {
  const url = livekitUrl();
  return url.replace(/^wss?:\/\//, 'https://').replace(/^https:\/\//, 'https://');
}

const breakoutRoomsMap = new Map<string, string[]>();

// Get token for guest (no auth required)
router.post('/token/guest', async (req: express.Request, res: Response) => {
  try {
    if (!livekitUrl() || !apiKey() || !apiSecret()) {
      return res.status(503).json({ error: 'LiveKit not configured. Set LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET in .env' });
    }
    const { roomName, participantName } = req.body;
    if (!roomName || !participantName) {
      return res.status(400).json({ error: 'roomName and participantName required' });
    }
    const identity = `guest-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const at = new AccessToken(apiKey(), apiSecret(), {
      identity,
      name: participantName,
    });
    at.addGrant({
      room: roomName,
      roomJoin: true,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });
    const token = await at.toJwt();
    res.json({ token, url: livekitUrl(), roomName });
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Create room
router.post('/rooms', async (req: express.Request, res: Response) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Room name required' });
    }
    const host = livekitHost();
    const svc = new RoomServiceClient(host, apiKey(), apiSecret());
    const room = await svc.createRoom({
      name: String(name).trim(),
      emptyTimeout: 10 * 60,
      maxParticipants: 50,
    });
    res.json({ room: { name: room.name, sid: room.sid } });
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
});


// List participants
router.get('/rooms/:roomName/participants', async (req: express.Request, res: Response) => {
  try {
    const { roomName } = req.params;
    const host = livekitHost();
    const svc = new RoomServiceClient(host, apiKey(), apiSecret());
    const participants = await svc.listParticipants(roomName);
    res.json({
      participants: participants.map((p) => ({
        identity: p.identity,
        name: p.name,
        sid: p.sid,
      })),
    });
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Start recording
router.post('/rooms/:roomName/recording/start', async (req: express.Request, res: Response) => {
  try {
    const { roomName } = req.params;
    const bucket = process.env.RECORDING_S3_BUCKET;
    const region = process.env.RECORDING_S3_REGION || 'us-east-1';
    const s3AccessKey = process.env.RECORDING_S3_ACCESS_KEY;
    const s3Secret = process.env.RECORDING_S3_SECRET_KEY;
    if (!bucket || !s3AccessKey || !s3Secret) {
      return res.status(503).json({ error: 'Recording not configured' });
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
    res.json({ egressId: info.egressId, status: info.status });
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Stop recording
router.post('/recording/stop', async (req: express.Request, res: Response) => {
  try {
    const { egressId } = req.body;
    if (!egressId) return res.status(400).json({ error: 'egressId required' });
    const host = livekitHost();
    const egressClient = new EgressClient(host, apiKey(), apiSecret());
    const info = await egressClient.stopEgress(egressId);
    res.json({ egressId: info.egressId, status: info.status });
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Create breakout rooms
router.post('/rooms/:roomName/breakout', async (req: express.Request, res: Response) => {
  try {
    const { roomName } = req.params;
    const count = Math.min(Math.max(Number(req.body.count) || 2, 1), 20);
    const host = livekitHost();
    const svc = new RoomServiceClient(host, apiKey(), apiSecret());
    const names: string[] = [];
    for (let i = 1; i <= count; i++) {
      const name = `${roomName}-breakout-${i}`;
      await svc.createRoom({ name, emptyTimeout: 10 * 60, maxParticipants: 20 });
      names.push(name);
    }
    breakoutRoomsMap.set(roomName, [...(breakoutRoomsMap.get(roomName) || []), ...names]);
    const baseUrl = process.env.FRONTEND_URL || '';
    const rooms = names.map((name) => ({
      name,
      joinUrl: `${baseUrl}?room=${encodeURIComponent(name)}`,
    }));
    res.json({ rooms });
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// List breakout rooms
router.get('/rooms/:roomName/breakout', async (req: express.Request, res: Response) => {
  const { roomName } = req.params;
  const names = breakoutRoomsMap.get(roomName) || [];
  const baseUrl = process.env.FRONTEND_URL || '';
  res.json({
    rooms: names.map((name) => ({
      name,
      joinUrl: `${baseUrl}?room=${encodeURIComponent(name)}`,
    })),
  });
});

export default router;
