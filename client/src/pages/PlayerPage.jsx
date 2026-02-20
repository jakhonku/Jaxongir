import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { getMaqom } from '../api';
import AudioPlayer from '../components/AudioPlayer';
import SheetMusic from '../components/SheetMusic';

const PlayerPage = () => {
  const { id } = useParams();
  const [maqom, setMaqom] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    getMaqom(id)
      .then(response => {
        setMaqom(response.data);
      })
      .catch(error => {
        console.error("Error fetching maqom:", error);
      });
  }, [id]);

  if (!maqom) return <div>Loading...</div>;

  return (
    <div className="player-page">
      <h2>{maqom.title}</h2>
      <p>{maqom.description}</p>

      <div className="player-container">
        <AudioPlayer
          src={maqom.audioUrl}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
        <div className="sheet-music-wrapper">
          <SheetMusic
            fileUrl={maqom.xmlUrl}
            isPlaying={isPlaying}
          />
        </div>
      </div>
    </div>
  );
};

export default PlayerPage;
