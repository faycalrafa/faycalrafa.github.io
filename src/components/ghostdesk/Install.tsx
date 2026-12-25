import { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { GHOSTDESK } from '@/data/releases';
import type { Dict } from '@/lib/i18n';

interface Props { t: Dict['ghostdesk']['install']; common: Pick<Dict['common'], 'copy' | 'copied' | 'copyFailed'> }

export default function Install({ t, common }: Props) {
  const [server, setServer] = useState(false);
  const command = GHOSTDESK.install + (server ? ' -s -- --headless' : '');
  return (
    <div className="rounded-input border border-line-strong bg-elevated p-3" data-wet>
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <span className="text-sm text-muted">{t.title}</span>
        <div className="segment" role="group" aria-label={t.label}>
          <button type="button" aria-pressed={!server} onClick={() => setServer(false)}>{t.full}</button>
          <button type="button" aria-pressed={server} onClick={() => setServer(true)}>{t.headless}</button>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3" dir="ltr">
        <code className="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap rounded-btn bg-canvas px-3 py-2.5 font-mono text-[13px] text-chip" tabIndex={0} aria-label={t.label}>{command}</code>
        <CopyButton text={command} label={common.copy} done={common.copied} failed={common.copyFailed} />
      </div>
    </div>
  );
}
