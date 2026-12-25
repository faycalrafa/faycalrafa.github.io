import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface Props { text: string; label: string; done: string; failed: string }

export function CopyButton({ text, label, done, failed }: Props) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('done');
    } catch {
      setState('failed');
    }
    setTimeout(() => setState('idle'), 1800);
  };
  return (
    <button type="button" className="btn btn-primary shrink-0" onClick={copy}>
      {state === 'done' ? <Check size={15} /> : <Copy size={15} />}
      <span aria-live="polite">{{ idle: label, done, failed }[state]}</span>
    </button>
  );
}
