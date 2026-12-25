"use client"
import { AudioLines, Bot, Mic, Pause } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "@/styles/voicebot.css"
import Lottie, { LottieRefCurrentProps } from "lottie-react";
import voiceAnimationData from "./voice-lottie-2.json"
import micAnimationData from "./mic-anim-1.json"
import pearlAnimationData from "./pearl.json"
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

export default function VoiceInputComponent() {
    const [isRecording, setIsRecording] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isThinking, setIsThinking] = useState(false)
    const [isBusy, setIsBusy] = useState(false);
    const router = useRouter();
     const audioRef = useRef<HTMLAudioElement | null>(null);

     const lottieRef = useRef<LottieRefCurrentProps>(null);

  useEffect(() => {
    if (lottieRef.current) {
      lottieRef.current.setSpeed(2); // Set the speed multiplier (e.g., 2x)
    }
  }, []);

    const handleSpeechRecognition = () => {
      if (isBusy || isRecording || isSpeaking) return;
      setIsBusy(true);
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.interimResults = true;

      if (window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
          setIsRecording(false);
          setIsSpeaking(false);
          setIsBusy(false);
          return;
      }
    };

    // const speakAfterAI = async (text: string) => {
    //   if (isThinking || isSpeaking) return;
    //   setIsThinking(true);
    //   try {
    //     const res = await voiceWithAI({currentQuestion: text, history});
    //     // const utterance = new SpeechSynthesisUtterance(res);
    //     // utterance.onstart = () => setIsSpeaking(true)
    //     // utterance.onend = () => setIsSpeaking(false)

    //     const audioUrl = await tts(res);

    //     const audio = new Audio(audioUrl);
    //     audioRef.current = audio;
    //     audio.onplay = () => setIsSpeaking(true);
    //     audio.onended = () => setIsSpeaking(false);
    //     audio.play();

    //   } catch (error) {
        
    //   } finally {
    //     setIsThinking(false);
    //   }
    // };

    // const stopSpeaking = () => {
    //   if (window.speechSynthesis.speaking) {
    //     window.speechSynthesis.cancel();
    //     setIsSpeaking(false);
    //   } else if (audioRef.current) {
    //     audioRef.current.pause();
    //     audioRef.current.currentTime = 0; // reset audio
    //     setIsSpeaking(false);
    //   }
    // };

    // useEffect(()=> {
    //   if (!transcript.trim()) return; 
    //     const timer = setTimeout(()=> {
    //       setHistory(prev=> [...prev, {
    //           role: "user",
    //           parts: [{ text: transcript }],
    //         }
    //       ])
    //       speakAfterAI(transcript);

          
    //     }, 800);
    //     return () => clearTimeout(timer);
    // }, [transcript])
  
    const stopSpeaking = () => {
  // Stop browser TTS if it's speaking
  if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    return;
  }

  // Stop custom audio playback (e.g. from a TTS audio URL)
  if (audioRef.current && !audioRef.current.paused) {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setIsSpeaking(false);
  }
};

  
    return (
      <div className="flex flex-col items-center justify-center py-10">
          <button
            onClick={handleSpeechRecognition}
            className={`outline-none ${(isRecording || isSpeaking) ? '' : ''}`} // rmv glow-button animate-pulse
            disabled={isRecording || isBusy}
          >
            {isRecording ? (
              <Lottie className="w-96" animationData={micAnimationData} loop={true} />
            ) : isSpeaking ? (
              <div className="flex flex-col gap-2 items-center justify-center"
                onClick={stopSpeaking}
              >
                <Lottie  lottieRef={lottieRef} className="w-96" animationData={voiceAnimationData} loop />
                <p className="text-gray-200 text-sm flex items-center gap-1">Click to pause <Pause /></p>
              </div>
            ) : (
              <div className="flex flex-col gap-2 items-center justify-center"
                onClick={()=> {
                  console.log('to stop here')
                }}
              >
                <div className="relative w-96 h-96 ">
                  <Lottie className="w-96 absolute" animationData={pearlAnimationData} loop={true} />
                  {!isThinking && <p className="absolute left-1/2 top-1/2 -translate-x-1/2">Tap to speak</p>}
                </div>
                {isThinking && <p className="text-gray-200 text-sm flex items-center gap-1">Thinking <Bot /></p>}
              </div>
            )}
          </button>
      </div>
    );
  }