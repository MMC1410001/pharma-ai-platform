import { useEffect, useRef } from 'react';
import { Room } from 'livekit-client';

export function useLiveKit(
  serverUrl: string,
  token: string,
  onConnected?: (room: Room) => void
) {
  const roomRef = useRef<Room | null>(null);

  useEffect(() => {
    const room = new Room();
    roomRef.current = room;

    room
      .connect(serverUrl, token, {
        autoSubscribe: true,
      })
      .then(() => {
        console.log('Connected to LiveKit');
        onConnected?.(room);
      })
      .catch(console.error);

    return () => {
      room.disconnect();
    };
  }, [token, serverUrl]);

  return roomRef;
}
