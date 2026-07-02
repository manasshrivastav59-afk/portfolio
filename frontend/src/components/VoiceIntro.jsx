import React, { useEffect, useState, useRef } from 'react';
import { Volume2, VolumeX, Play, RotateCcw } from 'lucide-react';

const VoiceIntro = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const utteranceRef = useRef(null);

  const introText = `Hello and welcome to my portfolio.
My name is Manas Shrivastav.
I am currently pursuing B.Tech in Computer Science Engineering.
I am passionate about Artificial Intelligence, Python Programming, Full Stack Development, and Web Technologies.
I love building intelligent software solutions that solve real-world problems.
My dream is to become an AI Engineer and develop innovative AI products that can help millions of people.
Thank you for visiting my portfolio.`;

  useEffect(() => {
    // Clean up voice synthesis on unmount
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const speak = () => {
    window.speechSynthesis.cancel(); // Stop any ongoing speech

    const utterance = new SpeechSynthesisUtterance(introText);
    utteranceRef.current = utterance;

    // Try to find a premium/natural English voice
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(voice => 
      voice.lang.startsWith('en-US') && voice.name.includes('Google') || 
      voice.lang.startsWith('en-') && voice.name.includes('Natural') ||
      voice.lang.startsWith('en-US') ||
      voice.lang.startsWith('en-GB')
    );
    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.rate = 1.0;
    utterance.pitch = 1.05;

    // Track status
    utterance.onstart = () => {
      setIsPlaying(true);
    };

    utterance.onend = () => {
      setIsPlaying(false);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
    };

    // If muted, set volume to 0
    utterance.volume = isMuted ? 0 : 1;

    window.speechSynthesis.speak(utterance);
  };

  const handleToggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    
    // Toggle volume on the active speech
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      // Re-trigger speech with updated mute setting
      const utterance = new SpeechSynthesisUtterance(introText);
      utteranceRef.current = utterance;
      const voices = window.speechSynthesis.getVoices();
      const englishVoice = voices.find(v => v.lang.startsWith('en-US'));
      if (englishVoice) utterance.voice = englishVoice;
      utterance.volume = newMuted ? 0 : 1;
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleRestart = () => {
    speak();
  };

  return (
    <div className="flex items-center gap-3 p-3 bg-white/5 dark:bg-black/20 border border-white/10 dark:border-cyanGlow/10 rounded-full backdrop-blur-md shadow-lg">
      <button
        onClick={isPlaying ? handleToggleMute : handleRestart}
        className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-cyanGlow/20 to-blueGlow/20 hover:from-cyanGlow/40 hover:to-blueGlow/40 border border-cyanGlow/30 text-cyanGlow transition-all duration-300 relative group"
        title={isPlaying ? (isMuted ? "Unmute Voice" : "Mute Voice") : "Introduce Me"}
      >
        {isPlaying ? (
          isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 animate-pulse" />
        ) : (
          <Play className="w-5 h-5 translate-x-[1px]" />
        )}
      </button>

      {/* Voice Wave Visualizer */}
      <div className="flex items-center gap-[3px] h-6 px-1">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
          let height = 'h-1';
          let delay = '0s';
          if (isPlaying && !isMuted) {
            height = i % 2 === 0 ? 'h-5' : 'h-3';
            delay = `${i * 0.1}s`;
          }
          return (
            <div
              key={i}
              className="w-[3px] bg-gradient-to-t from-blueGlow to-cyanGlow rounded-full transition-all duration-300"
              style={{
                height: isPlaying && !isMuted ? undefined : '4px',
                animation: isPlaying && !isMuted ? `pulseGlow 1.2s ease-in-out infinite` : 'none',
                animationDelay: delay
              }}
            />
          );
        })}
      </div>

      {isPlaying && (
        <button
          onClick={handleRestart}
          className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-all duration-200"
          title="Restart Intro"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      )}

      <span className="text-xs font-mono text-gray-400 pr-3 select-none">
        {isPlaying ? (isMuted ? "MUTED" : "INTRODUCING") : "VOICE INTRO"}
      </span>
    </div>
  );
};

export default VoiceIntro;
