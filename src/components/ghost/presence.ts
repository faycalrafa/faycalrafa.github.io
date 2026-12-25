/** Whether the visitor wants the ghost around. Shared by the ghost and its switch in the header. */
const KEY = 'ghost';
const EVENT = 'ghost:presence';

export const ghostIsOn = () => localStorage.getItem(KEY) !== 'off';

export const setGhost = (on: boolean) => {
  localStorage.setItem(KEY, on ? 'on' : 'off');
  dispatchEvent(new CustomEvent(EVENT, { detail: on }));
};

export const onGhostChange = (fn: (on: boolean) => void) => {
  const listen = (e: Event) => fn((e as CustomEvent<boolean>).detail);
  addEventListener(EVENT, listen);
  return () => removeEventListener(EVENT, listen);
};
