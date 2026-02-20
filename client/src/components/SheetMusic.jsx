import React, { useEffect, useRef } from 'react';
import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay';

const SheetMusic = ({ fileUrl, isPlaying }) => {
  const containerRef = useRef(null);
  const osmdRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // cleanup previous instance if exists
    if (containerRef.current.innerHTML) {
        containerRef.current.innerHTML = '';
    }

    const osmd = new OpenSheetMusicDisplay(containerRef.current, {
      autoResize: true,
      backend: 'svg',
      drawTitle: false,
      followCursor: true,
    });
    osmdRef.current = osmd;

    osmd.load(fileUrl).then(() => {
      osmd.render();
      osmd.cursor.show();
    }).catch(err => {
        console.error("OSMD load error:", err);
    });

    return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fileUrl]);

  useEffect(() => {
    if (isPlaying && osmdRef.current) {
      // Simple mock sync: advance cursor every 500ms
      // In a real app, this would be synchronized with audio timestamps
      intervalRef.current = setInterval(() => {
        try {
            if (osmdRef.current.cursor && !osmdRef.current.cursor.iterator.endReached) {
                osmdRef.current.cursor.next();
            } else {
                clearInterval(intervalRef.current);
            }
        } catch (e) {
            console.error(e);
        }
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isPlaying]);

  return (
    <div>
        <div style={{ color: '#666', fontStyle: 'italic', marginBottom: '10px' }}>
            Note: Audio synchronization is simulated for demonstration purposes.
        </div>
        <div ref={containerRef} className="sheet-music-container" style={{ width: '100%', minHeight: '400px' }} />
    </div>
  );
};

export default SheetMusic;
