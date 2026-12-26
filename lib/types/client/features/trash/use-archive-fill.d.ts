import { type ArchiveRowWire } from '../../../shared/wire.js';
import type { SessionDeleteRemote } from '../../api/remote.js';
import { type ArchiveTitlePatch } from './archive-titles.js';
export interface ArchiveFillProps {
    readonly deps: Pick<SessionDeleteRemote, 'rowTitles'>;
    /** 归档档活动；不活动一块都不发（默认档是回收站）。 */
    readonly active: boolean;
    /** 当前渲染窗口（`selection.ordered`）。 */
    readonly rows: readonly ArchiveRowWire[];
    readonly titles: ReadonlyMap<string, ArchiveTitlePatch>;
    readonly mergeTitles: (patch: ReadonlyMap<string, ArchiveTitlePatch>) => void;
}
export declare function useArchiveFill({ deps, active, rows, titles, mergeTitles }: ArchiveFillProps): void;
