# Video Call Application

A standalone video calling application built with React, LiveKit, and Express.

## Features

- ✅ Multi-participant video calls
- ✅ Audio/video controls (mute/unmute)
- ✅ Screen sharing
- ✅ Meeting recordings (S3)
- ✅ Breakout rooms
- ✅ Copy invite links
- ✅ Member management
- ✅ No authentication required

## Quick Start

### Prerequisites
- Node.js 18+
- LiveKit account (get free at livekit.io)
- AWS S3 (optional, for recordings)

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your LiveKit credentials
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 3. Open Browser

Visit the URL shown by Vite (default port 3000) and start a video call.

## Configuration

### Backend (.env)

```env
PORT=4000
LIVEKIT_URL=wss://your-livekit-url.livekit.cloud
LIVEKIT_API_KEY=your-api-key
LIVEKIT_API_SECRET=your-api-secret

# Optional: For recording
RECORDING_S3_BUCKET=your-bucket
RECORDING_S3_REGION=us-east-1
RECORDING_S3_ACCESS_KEY=your-key
RECORDING_S3_SECRET_KEY=your-secret
```

### Frontend (.env)

```env
# Point to your backend API (local or deployed)
VITE_API_URL=http://YOUR_API_URL/api
```


## Project Structure

```
video-call-standalone/
├── backend/
│   ├── src/
│   │   ├── middleware/
│   │   ├── routes/
│   │   │   ├── livekit.ts
│   │   │   └── v1.ts
│   │   └── server.ts
│   ├── openapi.json
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── MeetingRoomLiveKit.tsx  # Video call component
│   │   ├── utils/
│   │   │   └── api.ts         # API client
│   │   ├── App.tsx            # Main app
│   │   ├── main.tsx           # Entry point
│   │   └── index.css          # Styles
│   ├── .env
│   ├── package.json
│   ├── vite.config.ts
│   └── index.html
└── README.md
```

## How to Use

1. **Start Backend**: `cd backend && npm run dev`
2. **Start Frontend**: `cd frontend && npm run dev`
3. **Open Browser**: Go to the URL shown by Vite
4. **Enter Room Name**: Type any room name (e.g., "my-meeting")
5. **Enter Your Name**: Type your display name
6. **Click Join**: You'll enter the video call
7. **Share Link**: Click "Invite" to get the room link
8. **Share with Others**: Send the link to others to join

## Features Guide

### Video Controls
- **Microphone**: Toggle audio on/off
- **Camera**: Toggle video on/off
- **Screen Share**: Share your screen
- **Leave**: Exit the meeting

### Invite People
- Click "+ Invite" button
- Copy the meeting link
- Share with participants

### Recording (Optional)
- Configure S3 credentials in backend `.env`
- Click "Start recording" in meeting
- Recordings saved to S3 bucket

### Breakout Rooms
- Click "Create breakout rooms"
- Select number of rooms
- Move participants between rooms

## Build for Production

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
# Deploy dist/ folder to your hosting
```

## Deployment

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for step-by-step EC2 + S3 deployment using PuTTY and WinSCP.

## Troubleshooting

### Camera/Microphone Not Working
- Use HTTPS in production (required by browsers)

### Can't Connect to Backend
- Check backend is running on port 4000
- Verify CORS is enabled
- Check firewall settings

### LiveKit Connection Failed
- Verify LiveKit credentials in `.env`
- Check LiveKit URL format (wss://...)
- Ensure API key and secret are correct

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- LiveKit Components React
- Tailwind CSS

### Backend
- Node.js
- Express
- TypeScript
- LiveKit Server SDK

## License

MIT

## Support

For issues with:
- **LiveKit**: Check livekit.io/docs
- **This App**: Check the code or create an issue
