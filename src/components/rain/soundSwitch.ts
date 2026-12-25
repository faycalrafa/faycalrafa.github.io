/** The visitor's sound choice and what is playing, shared by separate React islands. */
let playing = false;

export const soundWanted = () => localStorage.getItem('sound') !== 'off';

const send = (name: string, on: boolean): void => { dispatchEvent(new CustomEvent(name, { detail: on })); };

const listen = (name: string, run: (on: boolean) => void) => {
  const handle = (e: Event) => run((e as CustomEvent<boolean>).detail);
  addEventListener(name, handle);
  return () => removeEventListener(name, handle);
};

export function setSound(on: boolean) {
  localStorage.setItem('sound', on ? 'on' : 'off');
  send('sound:switch', on);
}

export const isPlaying = () => playing;

export function setPlaying(on: boolean) {
  playing = on;
  send('sound:playing', on);
}

export const duck = (on: boolean) => send('sound:duck', on);

export const onSoundSwitch = (run: (on: boolean) => void) => listen('sound:switch', run);
export const onPlaying = (run: (on: boolean) => void) => listen('sound:playing', run);
export const onDuck = (run: (on: boolean) => void) => listen('sound:duck', run);
