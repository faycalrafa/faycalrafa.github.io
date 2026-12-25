import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { isPlaying, onPlaying, setSound } from '@/components/rain/soundSwitch';
import type { Dict } from '@/lib/i18n';

export function SoundButton({ t }: { t: Pick<Dict['common'], 'soundOn' | 'soundOff'> }) {
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setReady('AudioContext' in window);
    setPlaying(isPlaying());
    return onPlaying(setPlaying);
  }, []);

  if (!ready) return <span className="size-9" />;
  const action = playing ? t.soundOff : t.soundOn;
  const Icon = playing ? Volume2 : VolumeX;
  return (
    <button type="button" data-sound aria-label={action} title={action} aria-pressed={playing} onClick={() => setSound(!playing)}
      className="grid size-9 cursor-pointer place-items-center rounded-btn text-muted hover:bg-active hover:text-bright">
      <Icon size={17} />
    </button>
  );
}
