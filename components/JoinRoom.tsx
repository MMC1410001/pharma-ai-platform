// 'use client';
// import { useState } from 'react';
// import { useLiveKit } from '@/lib/useLiveKit';

// export default function JoinRoom() {
//   const [tokenData, setTokenData] = useState<{ token: string, identity: string, room: string } | null>(null);
//   const [joined, setJoined] = useState(false);

//   const handleJoin = async () => {
//     const res = await fetch('/api/get-token');
//     const data = await res.json();
//     console.log("join Room", data)
//     setTokenData(data);
//   };

//   const serverUrl = 'wss://acmevoice-lhsibhim.livekit.cloud'; // Replace with your LiveKit server
//   const roomRef = useLiveKit(
//     serverUrl,
//     tokenData?.token || '',
//     (room) => setJoined(true)
//   );
// console.log("roomRef",roomRef)
//   return (
//     <div className="p-6">
//       {!joined ? (
//         <button onClick={handleJoin}>Join Room</button>
//       ) : (
//         <p>You're connected! Speak to the assistant.</p>
//       )}
//     </div>
//   );
// }
//working code give token
// 'use client';

// import { useEffect, useRef, useState } from 'react';
// import { Room } from 'livekit-client';

// export default function JoinRoom() {
//   const [joined, setJoined] = useState(false);
//   const roomRef = useRef<Room | null>(null);

//   const handleJoin = async () => {
//     const res = await fetch('/api/get-token');
//     const { token } = await res.json();

//     const room = new Room();
//     roomRef.current = room;

//      try {
//       await room.connect('wss://acmevoice-lhsibhim.livekit.cloud', token); // ✅ connect directly on room
//       console.log('Connected to LiveKit!');
//       setJoined(true);
//     } catch (err) {
//       console.error('Connection failed:', err);
//     }
//   };

//   return (
//     <div className="p-6">
//       {!joined ? (
//         <button onClick={handleJoin}>Join Room</button>
//       ) : (
//         <p>You're connected! Speak to the assistant.</p>
//       )}
//     </div>
//   );
// }

'use client';

import { useEffect, useState } from 'react';
import {
  Room,
  RoomConnectOptions,
  createLocalAudioTrack,
  LocalAudioTrack,
} from 'livekit-client';

import AcmevoiceRoom from './AcmevoiceRoom';
import AcmevoiceVoiceClient from './AcmevoiceVoiceAssistant';


export default function LiveKitClient({ identity, roomName, userName }: {
  identity: string;
  roomName: string;
  userName: string;
}) {
  const [connected, setConnected] = useState(false);
  const [micTrack, setMicTrack] = useState<LocalAudioTrack | null>(null);
  const [room, setRoom] = useState<Room | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);

let tokenNew='';
  useEffect(() => {
    const joinRoom = async () => {
      try {
        // 1. Fetch token
        // const res = await fetch(process.env.NEXT_PUBLIC_GET_TOKEN_API!, {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({ identity, room: roomName }),
        // });
        const res = await fetch('/api/get-token');
        
        const { token, identity } = await res.json();
 tokenNew = token; 
        // 2. Initialize and connect Room
        const room = new Room();
        await room.connect(process.env.NEXT_PUBLIC_LIVEKIT_URL!, token, {
          autoSubscribe: true,
        } as RoomConnectOptions);
        console.log("Room",room);
        // 3. Publish mic
        const mic  = await createLocalAudioTrack();
        await room.localParticipant.publishTrack(mic);

        console.log(`✅ ${identity} joined ${roomName} with mic`);
        setMicTrack(mic);
        setRoom(room);
        setConnected(true);

        room.on('participantConnected', (p: { identity: any; }) => {
          console.log('👤 Connected:', p.identity);
        });

      room.on('trackSubscribed', (track, publication, participant) => {
  console.log(`🎧 Received track from ${participant.identity}`, track);

  if (track.kind === 'audio') {
    const el = track.attach();
    el.play();
    document.body.appendChild(el); // ensure it’s in DOM
  }
});

   

        room.on('disconnected', () => {
          console.log('🔌 Disconnected');
        });

      } catch (err) {
        console.error('❌ LiveKit connection error:', err);
      }
    };

    joinRoom();
  }, [identity, roomName])


 const toggleMic = async () => {
  if (!room || !micTrack) return;

  if (!isMuted) {
    // Unpublish mic (completely stops sending audio)
    await room.localParticipant.unpublishTrack(micTrack);
    micTrack.stop(); // also stops mic device
  } else {
    // Recreate and publish mic
    const newMic = await createLocalAudioTrack();
    await room.localParticipant.publishTrack(newMic);
    setMicTrack(newMic);
  }

  setIsMuted(!isMuted);
};

 // Ideally fetched server-side or in getServerSideProps
  const roomNameNew = 'healthcare-room-6637';
  
    // <div className="p-6 bg-white text-black">
    //   {connected
    //     ? `✅ Connected to ${roomName} as ${userName}`
    //     : `🔄 Connecting...`}
    // </div>
//      <div className="p-6 text-black flex flex-col items-center gap-4">
//       <p>
//        {connected && (
//   <pre className="bg-black text-white p-2 text-sm">
//     {`Room: ${roomName}\nMic: ${isMuted ? 'Muted' : 'Active'}\nAgent: waiting...`}
//   </pre>
// )}

//       </p>

//       <button
//         onClick={toggleMic}
//         className={`px-4 py-2 rounded ${
//           isMuted ? 'bg-red-500' : 'bg-green-500'
//         } text-white`}
//       >
//         {isMuted ? '🔇 Unmute Mic' : '🎤 Mute Mic'}
//       </button>
//     </div>
{/* <div className="p-4">
      <h1 className="text-xl font-bold mb-2">🎙️ Talk to Acmevoice</h1>
      <div className="text-sm text-gray-600">You are connected to {roomName}</div>

      <div className="mt-6 bg-gray-100 p-4 rounded-md">
        <h2 className="font-medium mb-2">💬 Conversation</h2>
        <ul className="max-h-64 overflow-y-auto space-y-2">
          {messages.map((msg, idx) => (
            <li key={idx}>
              <b>{msg.sender}:</b> {msg.text}
            </li>
          ))}
        </ul>
      </div>
    </div> */}
return (
    // <AcmevoiceRoom token={tokenNew} roomName={roomNameNew} />
     <AcmevoiceVoiceClient token={tokenNew} roomName={roomNameNew} />
  );
}


