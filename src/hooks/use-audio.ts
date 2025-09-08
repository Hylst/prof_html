"use client";

import { useCallback, useEffect, useRef } from "react";

// This hook can only run on the client side
export const useAudio = () => {
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    // Initialize AudioContext after component mounts, ensuring it runs on the client
    try {
      audioContextRef.current = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
    } catch (e) {
      console.error("Web Audio API is not supported in this browser.");
    }

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const playSound = useCallback(
    (type: "sine" | "square", frequency: number, duration: number, volume: number) => {
      if (!audioContextRef.current || audioContextRef.current.state === "suspended") {
        audioContextRef.current?.resume();
      }

      if (!audioContextRef.current) return;

      const oscillator = audioContextRef.current.createOscillator();
      const gainNode = audioContextRef.current.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContextRef.current.destination);

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, audioContextRef.current.currentTime);
      gainNode.gain.setValueAtTime(volume, audioContextRef.current.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContextRef.current.currentTime + duration
      );

      oscillator.start(audioContextRef.current.currentTime);
      oscillator.stop(audioContextRef.current.currentTime + duration);
    },
    []
  );

  const playSuccessSound = useCallback(() => {
    playSound("sine", 880, 0.5, 0.1);
  }, [playSound]);

  const playErrorSound = useCallback(() => {
    playSound("square", 150, 0.2, 0.05);
  }, [playSound]);

  return { playSuccessSound, playErrorSound };
};
