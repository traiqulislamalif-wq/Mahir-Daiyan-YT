import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Radio, Music, Sparkles } from 'lucide-react';

export const AmbientAudio: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [soundscape, setSoundscape] = useState<'rain' | 'waves' | 'lofi'>('rain');
  const [volume, setVolume] = useState(0.2);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const noiseNodeRef = useRef<AudioNode | null>(null);

  const startAudio = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }

    const ctx = audioCtxRef.current;
    if (noiseNodeRef.current) {
      try {
        noiseNodeRef.current.disconnect();
      } catch {
        // ignore
      }
    }

    const gainNode = ctx.createGain();
    gainNode.gain.value = volume;
    gainNode.connect(ctx.destination);
    gainNodeRef.current = gainNode;

    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (soundscape === 'rain') {
        // Pink/Brown noise filter for gentle rain
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5;
      } else if (soundscape === 'waves') {
        // Ocean waves with low frequency modulation
        const waveMod = Math.sin((i / bufferSize) * Math.PI * 4);
        output[i] = (Math.random() * 2 - 1) * 0.5 * (0.5 + 0.5 * waveMod);
      } else {
        // Soft lofi ambient chord frequencies
        const t = i / ctx.sampleRate;
        const synth = Math.sin(2 * Math.PI * 220 * t) * 0.1 + Math.sin(2 * Math.PI * 277.18 * t) * 0.08 + Math.sin(2 * Math.PI * 329.63 * t) * 0.08;
        output[i] = synth + (Math.random() * 2 - 1) * 0.02;
      }
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter
    const filter = ctx.createBiquadFilter();
    filter.type = soundscape === 'lofi' ? 'lowpass' : 'bandpass';
    filter.frequency.value = soundscape === 'rain' ? 800 : soundscape === 'waves' ? 400 : 1200;
    filter.Q.value = 1.0;

    whiteNoise.connect(filter);
    filter.connect(gainNode);
    whiteNoise.start();

    noiseNodeRef.current = whiteNoise;
    setIsPlaying(true);
  };

  const stopAudio = () => {
    if (noiseNodeRef.current) {
      try {
        noiseNodeRef.current.disconnect();
      } catch {
        // ignore
      }
    }
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      startAudio();
    }
  }, [soundscape]);

  return (
    <div className="flex items-center gap-2 rounded-full border border-slate-200/50 bg-white/70 px-3 py-1.5 backdrop-blur-md dark:border-slate-800/60 dark:bg-slate-900/70">
      <button
        onClick={togglePlay}
        className="flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
        title="Toggle Ambient Atmosphere"
      >
        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5 text-blue-500 animate-pulse" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-slate-400" />
        )}
        <span className="hidden sm:inline">
          {isPlaying ? 'Atmosphere On' : 'Ambient Audio'}
        </span>
      </button>

      {isPlaying && (
        <div className="flex items-center gap-1 border-l border-slate-300/40 pl-2 dark:border-slate-700/50">
          <button
            onClick={() => setSoundscape('rain')}
            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition ${
              soundscape === 'rain'
                ? 'bg-blue-600 text-white'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            Rain
          </button>
          <button
            onClick={() => setSoundscape('waves')}
            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition ${
              soundscape === 'waves'
                ? 'bg-purple-600 text-white'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            Waves
          </button>
          <button
            onClick={() => setSoundscape('lofi')}
            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition ${
              soundscape === 'lofi'
                ? 'bg-amber-600 text-white'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            Lofi
          </button>
        </div>
      )}
    </div>
  );
};
