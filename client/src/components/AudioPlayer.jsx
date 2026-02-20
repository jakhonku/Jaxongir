import React, { useRef, useEffect } from 'react';

const AudioPlayer = ({ src, onTimeUpdate, onPlay, onPause }) => {
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  const handleTimeUpdate = () => {
    if (onTimeUpdate && audioRef.current) {
      onTimeUpdate(audioRef.current.currentTime);
    }
  };

  return (
    <div className="audio-player">
      <audio
        ref={audioRef}
        controls
        src={src}
        onTimeUpdate={handleTimeUpdate}
        onPlay={onPlay}
        onPause={onPause}
      >
        Your browser does not support the audio element.
      </audio>
    </div>
  );
};

export default AudioPlayer;
