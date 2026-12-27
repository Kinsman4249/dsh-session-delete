import type { SessionDeleteRemote, TrashEntryLike } from '../../api/remote.js';
import type { Translate } from '../../lib/copy.js';
import { type PurgeSelectionSeed } from './purge-selection-dialog.js';
import type { TrashQuery } from './use-trash-query.js';
export interface PendingPurgeImportSeed extends PurgeSelectionSeed {
    readonly token: number;
}
export interface PendingPurgeImportInput {
    readonly deps: Pick<SessionDeleteRemote, 'purgeSelection'>;
    readonly query: Pick<TrashQuery, 'list' | 'refreshing' | 'reload'>;
    readonly rows: ReadonlyMap<string, TrashEntryLike>;
    readonly busy: boolean;
    readonly checkedCount: number;
    readonly onSearchClear: () => void;
    readonly onSelect: (ids: readonly string[], code: string) => void;
    readonly t: Translate;
}
export interface PendingPurgeImportHandle {
    readonly open: boolean;
    readonly seed: PendingPurgeImportSeed | null;
    readonly openManual: () => void;
    readonly close: () => void;
}
export declare function usePendingPurgeImport({ deps, query, rows, busy, checkedCount, onSearchClear, onSelect, t, }: PendingPurgeImportInput): PendingPurgeImportHandle;
