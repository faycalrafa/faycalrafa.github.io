import { BOOKREADER } from '@/data/releases';
import { useRelease } from '@/lib/release';

export default function Version() {
  return <span className="chip">{useRelease(BOOKREADER.api)?.version ?? BOOKREADER.version}</span>;
}
