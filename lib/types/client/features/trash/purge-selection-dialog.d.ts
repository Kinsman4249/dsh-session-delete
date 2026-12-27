import type { PurgeSelectionWire } from '../../../shared/wire.js';
import type { SessionDeleteRemote, TrashEntryLike } from '../../api/remote.js';
import type { Translate } from '../../lib/copy.js';
import type { TrashQuery } from './use-trash-query.js';
/** 查码的统一落面：整批（`total > 0`）先重读清单再交结果；否则交失败句；已取消回 `null`。 */
export type PurgeSelectionLookup = {
    readonly kind: 'found';
    readonly result: PurgeSelectionWire;
} | {
    readonly kind: 'error';
    readonly message: string;
};
export declare function lookupPurgeSelection(deps: Pick<SessionDeleteRemote, 'purgeSelection'>, reload: () => Promise<void>, selectionCode: string, signal: AbortSignal, invalidMessage: string): Promise<PurgeSelectionLookup | null>;
/** 自动打开对话框时要预填的清单码、已查结果或失败原文（从工具回执直达时不再重复查一次）。 */
export interface PurgeSelectionSeed {
    readonly code: string;
    readonly result: PurgeSelectionWire | null;
    readonly error: string;
}
export declare function PurgeSelectionDialog({ deps, query, rows, checkedCount, initial, onClose, onSelect, t, }: {
    deps: Pick<SessionDeleteRemote, 'purgeSelection'>;
    query: Pick<TrashQuery, 'list' | 'refreshing' | 'reload'>;
    rows: ReadonlyMap<string, TrashEntryLike>;
    checkedCount: number;
    /** 自动打开时预填：跳过输入与首次查码，直接显示外部那一次的结果或错误。 */
    initial?: PurgeSelectionSeed | undefined;
    onClose: () => void;
    onSelect: (ids: readonly string[], code: string) => void;
    t: Translate;
}): import("react").JSX.Element;
