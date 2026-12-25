// 'use client';

// import { useEffect, useRef, useState } from 'react';
// import { Track, RoomEvent, RemoteAudioTrack } from 'livekit-client';
// import Lottie, { LottieRefCurrentProps } from 'lottie-react';
// import micAnimationData from '@/components/VoiceAI/mic-anim-1.json';
// import voiceAnimationData from '@/components/VoiceAI/voice-lottie-2.json';
// import pearlAnimationData from '@/components/VoiceAI/pearl.json';
// import { Pause, Bot } from 'lucide-react';
// import { joinLiveKitRoom } from '@/lib/livekit';

// export default function AcmevoiceVoiceClient({
//   token,
//   roomName,
// }: {
//   token: string;
//   roomName: string;
// }) {
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const [isThinking, setIsThinking] = useState(false);
//   const [roomStatus, setRoomStatus] = useState('Connecting...');
//   const roomRef = useRef<any>(null);
//   const audioRef = useRef<HTMLAudioElement | null>(null);
//   const lottieRef = useRef<LottieRefCurrentProps>(null);

//   useEffect(() => {
//     if (lottieRef.current) {
//       lottieRef.current.setSpeed(2); // Optional: Make animation faster
//     }
//   }, []);

//   useEffect(() => {
//     let room: any;
//     const connectToRoom = async () => {
//     //   const room = await connect(token, {
//     //     roomName,
//     //     autoSubscribe: true,
//     //   });

//        room = await joinLiveKitRoom(room);
//             roomRef.current = room;
//             setRoomStatus('Connected');

//       room.on(RoomEvent.TrackSubscribed, (track: Track) => {
//         if (track.kind === Track.Kind.Audio) {
//           const remoteAudio = track as RemoteAudioTrack;
//           const audioElement = remoteAudio.attach();
//           audioRef.current = audioElement;
//           audioElement.play();
//           setIsSpeaking(true);

//           audioElement.onended = () => {
//             setIsSpeaking(false);
//           };
//         }
//       });

//       room.on(RoomEvent.Disconnected, () => {
//         setRoomStatus('Disconnected');
//         setIsSpeaking(false);
//       });
//     };

//     connectToRoom();

//     return () => {
//       if (roomRef.current) roomRef.current.disconnect();
//     };
//   }, [token, roomName]);

//   const stopSpeaking = () => {
//     if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
//       window.speechSynthesis.cancel();
//       setIsSpeaking(false);
//     } else if (audioRef.current && !audioRef.current.paused) {
//       audioRef.current.pause();
//       audioRef.current.currentTime = 0;
//       setIsSpeaking(false);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center py-10 space-y-4">
//       <h2 className="text-xl font-semibold">Acmevoice Voice Assistant</h2>
//       <p className="text-sm text-gray-500">{roomStatus}</p>

//       <button
//         onClick={stopSpeaking}
//         className="outline-none"
//         disabled={!isSpeaking}
//       >
//         {isSpeaking ? (
//           <div className="flex flex-col gap-2 items-center justify-center">
//             <Lottie
//               lottieRef={lottieRef}
//               className="w-96"
//               animationData={voiceAnimationData}
//               loop
//             />
//             <p className="text-gray-200 text-sm flex items-center gap-1">
//               Click to pause <Pause />
//             </p>
//           </div>
//         ) : (
//           <div className="flex flex-col gap-2 items-center justify-center">
//             <div className="relative w-96 h-96">
//               <Lottie
//                 className="w-96 absolute"
//                 animationData={pearlAnimationData}
//                 loop
//               />
//               {!isThinking && (
//                 <p className="absolute left-1/2 top-1/2 -translate-x-1/2 text-white">
//                   Waiting for voice...
//                 </p>
//               )}
//             </div>
//             {isThinking && (
//               <p className="text-gray-200 text-sm flex items-center gap-1">
//                 Thinking <Bot />
//               </p>
//             )}
//           </div>
//         )}
//       </button>
//     </div>
//   );
// }

'use client';

import { useEffect, useRef, useState } from 'react';
import { Track, RoomEvent, RemoteAudioTrack } from 'livekit-client';
import Lottie, { LottieRefCurrentProps } from 'lottie-react';
import micAnimationData from '@/components/VoiceAI/mic-anim-1.json';
import voiceAnimationData from '@/components/VoiceAI/voice-lottie-2.json';
import pearlAnimationData from '@/components/VoiceAI/pearl.json';
import { Pause, Bot, Mic } from 'lucide-react';
import { joinLiveKitRoom } from '@/lib/livekit';
import '@/styles/voicebot.css';
import { createLocalAudioTrack } from 'livekit-client';
import { Button } from './ui/button';

export default function AcmevoiceVoiceClient({ token, roomName }: { token: string; roomName: string }) {
  const [roomStatus, setRoomStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [bgClass, setBgClass] = useState('');
  const [micEnabled, setMicEnabled] = useState(false);
const [bgMode, setBgMode] = useState('');


  const roomRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  let queuedRemoteAudio: HTMLAudioElement | null = null;
  const queuedRemoteAudioRef = useRef<HTMLAudioElement | null>(null);


  useEffect(() => {
    if (lottieRef.current) lottieRef.current.setSpeed(2);
  }, []);

  useEffect(() => {
    const connectToRoom = async () => {
        let roomName: any;
      const room = await joinLiveKitRoom(roomName);
      roomRef.current = room;
      setRoomStatus('connected');

      room.on(RoomEvent.TrackSubscribed, (track: Track) => {
        if (track.kind === Track.Kind.Audio) {
          const remoteAudio = track as RemoteAudioTrack;
          const audioElement = remoteAudio.attach();
          audioRef.current = audioElement;
          queuedRemoteAudio = audioElement;
          setIsThinking(false);
          setIsSpeaking(true);
          setBgClass('bg-ai-speaking');

          audioElement.onended = () => {
            setIsSpeaking(false);
            setBgClass('');
          };
        }
      });

      room.on(RoomEvent.Disconnected, () => {
        setRoomStatus('disconnected');
        setIsSpeaking(false);
        setIsListening(false);
        setIsThinking(false);
        setBgClass('');
      });
    };

    connectToRoom();

    return () => {
      if (roomRef.current) roomRef.current.disconnect();
    };
  }, [token, roomName]);

//   const handleSpeakClick = () => {
//     if (roomStatus !== 'connected' || isSpeaking || isThinking) return;

//     console.log('User started speaking...');
//     setIsListening(true);
//     setBgClass('bg-user-speaking');

//     // Simulate end of user's speaking after 3 seconds
//     setTimeout(() => {
//       setIsListening(false);
//       setIsThinking(true);
//       setBgClass('');

//       // Simulate AI playback delay
//       setTimeout(() => {
//         if (queuedRemoteAudio) {
//           queuedRemoteAudio.play();
//           queuedRemoteAudio.onended = () => {
//             setIsSpeaking(false);
//             setBgClass('');
//           };
//           setIsSpeaking(true);
//           setBgClass('bg-ai-speaking');
//           queuedRemoteAudio = null;
//         }
//       }, 1000);
//     }, 3000);
//   };

const handleSpeakClick = async () => {
 // if (roomStatus !== 'connected' || isSpeaking || isThinking) return;
console.log("roomStatus handleSpeakClick",roomStatus)
  setIsListening(true);
  //setBgMode('listening');

  try {
       const micTrack = await createLocalAudioTrack({
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
        sampleRate: 48000,
        channelCount: 1,
    });
    setMicEnabled(true);

    await roomRef.current?.localParticipant.publishTrack(micTrack);

    // Wait 3 seconds (simulate talking)
    setTimeout(async () => {
      setIsListening(false);
      setMicEnabled(false);
      setIsThinking(true);
      setBgMode('idle');

      // Stop mic track
      micTrack.stop();
      await roomRef.current?.localParticipant.unpublishTrack(micTrack);

      // Simulate AI response
      setTimeout(() => {
        if (queuedRemoteAudioRef.current) {
  queuedRemoteAudioRef.current.play();
  queuedRemoteAudioRef.current.onended = () => {
    setIsSpeaking(false);
  };
  setIsSpeaking(true);
  queuedRemoteAudioRef.current = null;
 
        } else {
          setIsThinking(false);
        }
      }, 1500);
    }, 3000);
  } catch (err) {
    console.error('Mic access failed:', err);
    setIsListening(false);
    setMicEnabled(false);
    setBgMode('idle');
  }
};
  const stopSpeaking = () => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsSpeaking(false);
    setBgClass('');
  };

  const getStatusLabel = () => {
    if (roomStatus === 'connecting') return 'Connecting...';
    if (isSpeaking) return 'Speaking...';
    if (isThinking) return 'Thinking...';
    if (isListening) return 'Listening...';
    if (roomStatus === 'connected') return 'Ready to Speak';
    return 'Disconnected';
  };

  return (
    <div className={`flex flex-col items-center justify-center py-10 space-y-4 transition-all duration-300 ${bgClass}`}>
      <h2 className="text-xl font-semibold">Acmevoice Voice Assistant</h2>
      <p className="text-sm text-gray-500">{getStatusLabel()}</p>

    <button
  onClick={handleSpeakClick}
  disabled={roomStatus !== 'connected' || isSpeaking || isThinking}
  className="outline-none disabled:opacity-50"
>
  {isSpeaking ? (
    <div className="flex flex-col items-center">
      <Lottie
        lottieRef={lottieRef}
        className="w-80"
        animationData={micAnimationData}
        loop
      />
      <p className="text-gray-200 text-sm flex items-center gap-1 mt-2">
        Speaking... <Pause onClick={stopSpeaking} className="cursor-pointer" />
      </p>
    </div>
  ) : isListening ? (
    <div className="relative w-80 h-80">
      <Lottie
        className="absolute w-full h-full"
        animationData={pearlAnimationData}
        loop
      />
      <p className="absolute left-1/2 top-1/2 -translate-x-1/2 text-white">
        Listening... <Mic className="inline ml-1" />
      </p>
    </div>
  ) : isThinking ? (
    <div className="relative w-80 h-80">
      <Lottie
        className="absolute w-full h-full"
        animationData={voiceAnimationData}
        loop
      />
      <p className="absolute left-1/2 top-1/2 -translate-x-1/2 text-white">
        Thinking...
      </p>
    </div>
  ) : (
    <div className="relative w-80 h-80">
      <Lottie
        className="absolute w-full h-full"
        animationData={pearlAnimationData}
        loop
      />
      <p className="absolute left-1/2 top-1/2 -translate-x-1/2 text-white">
        Tap to Speak <Mic className="inline ml-1" />
      </p>
    </div>
  )}
</button>

    </div>
  );
}


