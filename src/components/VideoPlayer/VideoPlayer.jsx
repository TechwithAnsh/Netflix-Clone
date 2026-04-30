import { useRef, useEffect, useState } from 'react';
import { updateWatchProgress, getMovieProgress } from '../../utils/storage';
import './VideoPlayer.css';

/**
 * VideoPlayer — HTML5 video player with playback progress persistence.
 * Uses a sample video since TMDB doesn't provide actual streams.
 */
export default function VideoPlayer({ movieId, title }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Sample video URL (Big Buck Bunny — public domain)
  const videoSrc = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

  // Restore saved progress on mount
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !movieId) return;

    const savedProgress = getMovieProgress(Number(movieId));
    if (savedProgress > 0 && savedProgress < 98) {
      video.currentTime = (savedProgress / 100) * video.duration || 0;
    }
  }, [movieId]);

  // Save progress periodically
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !movieId) return;

    const handleTimeUpdate = () => {
      if (video.duration > 0) {
        const progress = Math.round((video.currentTime / video.duration) * 100);
        updateWatchProgress(Number(movieId), progress);
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    return () => video.removeEventListener('timeupdate', handleTimeUpdate);
  }, [movieId]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="video-player">
      <div className="video-player__container" onClick={togglePlay}>
        <video
          ref={videoRef}
          className="video-player__video"
          src={videoSrc}
          controls
          autoPlay
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      </div>
      {title && <h2 className="video-player__title">{title}</h2>}
    </div>
  );
}
