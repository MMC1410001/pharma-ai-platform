'use client';

import { useEffect, useRef, useState } from 'react';
import { Track, RoomEvent,LocalAudioTrack } from 'livekit-client';
import { joinLiveKitRoom } from '@/lib/livekit';
import { Mic, MicOff } from 'lucide-react';

type Message = { sender: string; text: string };

export default function AcmevoiceRoom({
  token,
  roomName,
}: {
  token: string;
  roomName: string;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const [roomStatus, setRoomStatus] = useState('Connecting...');
  const audioTrackRef = useRef<LocalAudioTrack | null>(null);
  const roomRef = useRef<any>(null);

  useEffect(() => {
    let room: any;

    const connectToRoom = async () => {
      room = await joinLiveKitRoom(room);
      roomRef.current = room;
      setRoomStatus('Connected');

      //  // Save audio track reference for mute/unmute
      // const localTracks = room.localParticipant.audioTracks;
      // const firstTrack = Array.from(localTracks.values())[0]?.track;
      // if (firstTrack instanceof LocalAudioTrack) {
      //   audioTrackRef.current = firstTrack;
      // }

room.on(RoomEvent.TrackSubscribed, (track: { kind: Track.Kind; }, publication: any, participant: any) => {
  // data tracks have kind Unknown but have 'on' method for 'message'
  if (track.kind === Track.Kind.Unknown && typeof (track as any).on === 'function') {
    (track as any).on('message', (payload: Uint8Array) => {
      const msg = new TextDecoder().decode(payload);
      const parsed = JSON.parse(msg);
      if (parsed.type === 'transcript') {
        setMessages((prev) => [...prev, { sender: 'You', text: parsed.text }]);
      } else if (parsed.type === 'response') {
        setMessages((prev) => [...prev, { sender: 'Acmevoice', text: parsed.text }]);
      }
    });
  }
});


    };

    connectToRoom();

    return () => {
     // if (room) room.disconnect();
     if (roomRef.current) roomRef.current.disconnect();
    };
  }, [token, roomName]);

  // const toggleMic = () => {
  //   if (audioTrackRef.current) {
  //     if (isMuted) {
  //       audioTrackRef.current.setEnabled(true);
  //       setIsMuted(false);
  //     } else {
  //       audioTrackRef.current.setEnabled(false);
  //       setIsMuted(true);
  //     }
  //   }
  // };

  return (
    <div className="p-4 max-w-xl mx-auto space-y-3">
      <h2 className="text-xl font-semibold">Acmevoice Voice Assistant</h2>
      <div className="text-center text-sm text-gray-500">{roomStatus}</div>
      <div className="bg-gray-100 p-4 rounded h-[300px] overflow-y-scroll">
        {messages.map((msg, i) => (
          <div key={i} className="mb-2">
            <strong>{msg.sender}:</strong> {msg.text}
          </div>
        ))}
      </div>
    </div>
  );
}
