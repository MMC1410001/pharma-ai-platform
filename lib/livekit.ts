import {
  Room,
  createLocalAudioTrack,
  RoomConnectOptions,
} from 'livekit-client';

export async function joinLiveKitRoom(token: string) {
  const room = new Room();

  const livekitUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL!; // replace with your LiveKit server URL

  const options: RoomConnectOptions = {
    autoSubscribe: true,
  };

  await room.connect(livekitUrl, token, options);

  // Publish microphone audio
  // const micTrack = await createLocalAudioTrack();
  // await room.localParticipant.publishTrack(micTrack);

  return room;
}
