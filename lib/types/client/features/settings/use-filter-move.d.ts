import type { FilterPreviewWire } from '../../../shared/wire.js';
import type { Translate } from '../../lib/copy.js';
import type { SessionDeleteRemote } from '../../api/remote.js';
export type FilterPreviewReady = Extract<FilterPreviewWire, {
    readonly available: true;
}>;
export type FilterMoveDeps = Pick<SessionDeleteRemote, 'filterPreview' | 'applyOutcomes' | 'progress'>;
export interface FilterMoveView {
    readonly idPrefix: string;
    readonly titleQuery: string;
    readonly unownedOnly: boolean;
    readonly archivedOnly: boolean;
    readonly hasCondition: boolean;
    readonly scanning: boolean;
    readonly busy: boolean;
    readonly report: FilterPreviewReady | null;
    readonly corpusMissing: boolean;
    readonly scanFailure: string | null;
    readonly confirmOpen: boolean;
    readonly excludedIds: ReadonlySet<string>;
    readonly truncated: boolean;
    readonly selectedCount: number;
    readonly affectedCount: number;
    readonly followingIds: ReadonlySet<string>;
    readonly ownedCount: number;
    readonly moving: {
        readonly done: number;
        readonly total: number;
    } | null;
    readonly movingIds: readonly string[];
    readonly resultNotice: string | null;
    readonly resultFailure: string | null;
    setIdPrefix(next: string): void;
    setTitleQuery(next: string): void;
    toggleUnownedOnly(): void;
    toggleArchivedOnly(): void;
    runScan(): Promise<void>;
    toggleItem(sessionId: string): void;
    selectAll(): void;
    selectNone(): void;
    openConfirm(): void;
    closeConfirm(): void;
    runMove(): Promise<void>;
}
export declare function useFilterMove({ deps, t }: {
    deps: FilterMoveDeps;
    t: Translate;
}): FilterMoveView;
