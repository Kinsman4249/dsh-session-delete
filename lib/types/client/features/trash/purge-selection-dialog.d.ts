import type { SessionDeleteRemote, TrashEntryLike } from '../../api/remote.js';
import type { Translate } from '../../lib/copy.js';
import type { TrashQuery } from './use-trash-query.js';
export declare function PurgeSelectionDialog({ deps, query, rows, checkedCount, onClose, onSelect, t, }: {
    deps: Pick<SessionDeleteRemote, 'purgeSelection'>;
    query: Pick<TrashQuery, 'list' | 'refreshing' | 'reload'>;
    rows: ReadonlyMap<string, TrashEntryLike>;
    checkedCount: number;
    onClose: () => void;
    onSelect: (ids: readonly string[], code: string) => void;
    t: Translate;
}): import("react").JSX.Element;
