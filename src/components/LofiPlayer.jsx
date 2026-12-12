import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Headphones, Pause, Play, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';

const LofiContext = createContext(null);
const track = `${import.meta.env.BASE_URL}audio/5%20Minute%20Timer%20Lofi.mp3`;
const actions = {
  idle: { label: 'Play lo-fi', Icon: Headphones },
  loading: { label: 'Cancel', Icon: X },
  playing: { label: 'Pause', Icon: Pause },
  paused: { label: 'Resume', Icon: Play },
  ended: { label: 'Replay', Icon: RotateCcw },
  error: { label: 'Retry', Icon: RotateCcw },
};

export function LofiProvider({ children }) {
  const audioRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const [muted, setMuted] = useState(false);
  const [inlineVisible, setInlineVisible] = useState(false);

  function togglePlayback() {
    const audio = audioRef.current;
    if (!audio.paused) {
      audio.pause();
      return;
    }

    if (audio.error) audio.load();
    if (audio.ended) audio.currentTime = 0;
    setStatus('loading');
    audio.play().catch(error => {
      if (error.name === 'AbortError') return;
      setStatus(error.name === 'NotAllowedError' ? 'idle' : 'error');
    });
  }

  function toggleMute() {
    const audio = audioRef.current;
    audio.muted = !audio.muted;
  }

  return (
    <LofiContext.Provider value={{ status, muted, togglePlayback, toggleMute, setInlineVisible }}>
      <audio
        ref={audioRef}
        src={track}
        autoPlay
        onPlay={() => setStatus('loading')}
        onPlaying={() => setStatus('playing')}
        onPause={event => {
          const audio = event.currentTarget;
          if (audio.paused && !audio.error && !audio.ended) setStatus('paused');
        }}
        onEnded={() => setStatus('ended')}
        onError={() => setStatus('error')}
        onVolumeChange={event => setMuted(event.currentTarget.muted)}
      />
      {children}
      {status !== 'idle' && !inlineVisible && (
        <div
          className="fixed left-4 z-40 rounded-full border border-ink bg-paper-light px-2 text-ink shadow-sketch"
          style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
        >
          <LofiControls floating />
        </div>
      )}
    </LofiContext.Provider>
  );
}

export function LofiControls({ floating = false }) {
  const { status, muted, togglePlayback, toggleMute, setInlineVisible } = useContext(LofiContext);
  const controls = useRef(null);

  useEffect(() => {
    if (floating) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInlineVisible(entry.intersectionRatio >= 0.9);
    }, { threshold: 0.9, rootMargin: '-84px 0px 0px' });
    observer.observe(controls.current);
    return () => {
      observer.disconnect();
      setInlineVisible(false);
    };
  }, [floating, setInlineVisible]);

  const { Icon, label } = actions[status];
  const buttonStyle = 'inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full text-indigo-deep hover:bg-indigo-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-sketch';

  return (
    <div ref={controls} role="group" aria-label="Lo-fi music" className="flex items-center gap-1 text-sm font-medium">
      <span role="status" className="text-xs text-ink-muted">
        {status === 'error' && 'Audio unavailable'}
        {status === 'loading' && 'Loading…'}
      </span>
      <button type="button" className={buttonStyle + ' px-3'} onClick={togglePlayback}>
        <Icon size={16} aria-hidden="true" />
        {label}
      </button>
      {status !== 'idle' && status !== 'error' && (
        <button type="button" className={buttonStyle} onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
          {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>
      )}
    </div>
  );
}
