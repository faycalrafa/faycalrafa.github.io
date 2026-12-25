import { bookreader } from './bookreader';
import { common } from './common';
import { cv } from './cv';
import { ghost } from './ghost';
import { ghostdesk } from './ghostdesk';
import { home } from './home';
import { projects } from './projects';

export const en = { common, home, projects, ghostdesk, bookreader, cv, ghost };
/** Every language must have the same keys as English. */
export type Dict = typeof en;
