import { Mail } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { WhatsappMark } from '@/components/ui/brand';
import { CONTACT } from '@/data/site';
import type { Dict } from '@/lib/i18n';

/** A composer without a server: it hands the text to WhatsApp or the mail app. */
export default function Contact({ t }: { t: Dict['home']['contact'] }) {
  const [text, setText] = useState('');
  const box = useRef<HTMLTextAreaElement>(null);
  // Keep what was typed before this script arrived.
  useEffect(() => { if (box.current?.value) setText(box.current.value); }, []);
  const body = encodeURIComponent(text.trim());
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent(t.subject)}${body && `&body=${body}`}`;
  const whatsapp = CONTACT.whatsapp + (body && `?text=${body}`);
  return (
    <div className="rounded-input border border-line-strong bg-elevated p-2 transition-colors focus-within:border-white/30" data-wet>
      <label htmlFor="message" className="sr-only">{t.label}</label>
      <textarea ref={box} id="message" rows={4} defaultValue="" onChange={(e) => setText(e.target.value)} placeholder={t.placeholder} dir="auto"
        className="block w-full resize-none bg-transparent px-3 pt-2 text-base text-ink outline-none placeholder:text-label" />
      <div className="flex flex-wrap justify-end gap-2 pt-2">
        <a className="btn" href={mail}><Mail size={16} />{t.email}</a>
        <a className="btn btn-primary" href={whatsapp} target="_blank" rel="noreferrer"><WhatsappMark size={16} />{t.whatsapp}</a>
      </div>
    </div>
  );
}
