import React, { useEffect, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { ambientAudio } from '../../audio/ambientSynth';

/**
 * Accessible ambient audio control.
 * Starts paused (requires explicit user interaction), stays independent of scroll,
 * and never restarts during chapter transitions or signature looping.
 */
export const AmbientAudioPlayer: React.FC = () => {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    return () => {
      ambientAudio.dispose();
    };
  }, []);

  const togglePlay = async () => {
    if (playing) {
      ambientAudio.pause();
      setPlaying(false);
    } else {
      await ambientAudio.play();
      setPlaying(true);
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    ambientAudio.setMuted(next);
  };

  return (
    <div
      className="fixed bottom-5 left-[6vw] z-40 flex items-center gap-1.5 rounded-full border border-[#242321] bg-[#080808]/85 backdrop-blur-md px-3 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
      role="region"
      aria-label="Ambient soundtrack controls"
    >
      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? 'Pause ambient music' : 'Play ambient music'}
        aria-pressed={playing}
        className="flex items-center justify-center w-7 h-7 rounded-full text-[#f4f0e9] hover:text-[#ff4b25] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
      >
        {playing ? <Pause size={13} /> : <Play size={13} className="translate-x-[0.5px]" />}
      </button>

      <span className="hidden sm:inline text-[11px] font-medium text-[#96918a] pr-1 select-none">
        {playing ? (muted ? 'Muted' : 'Ambient') : 'Sound'}
      </span>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? 'Unmute ambient music' : 'Mute ambient music'}
        aria-pressed={muted}
        className="flex items-center justify-center w-7 h-7 rounded-full text-[#96918a] hover:text-[#f4f0e9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
      >
        {muted ? <VolumeX size={13} className="text-[#ff4b25]" /> : <Volume2 size={13} />}
      </button>
    </div>
  );
};
