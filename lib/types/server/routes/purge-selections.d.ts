import type { PurgeSelectionWire } from '../../shared/wire.js';
import type { CoreDeps, DeleteDeps } from '../deps.js';
import type { TrashEntry } from '../services/trash/entry.js';
import { scopeFromRows, type AgentCall } from '../services/verbs/agent-scope.js';
type Targets = Awaited<ReturnType<typeof scopeFromRows>>['targets'];
interface WatchedGroup {
    readonly fingerprint: string;
    readonly entryIds: ReadonlySet<string>;
}
interface Selection {
    readonly caller: string;
    readonly lifetime: AbortSignal;
    readonly expiresAt: number;
    readonly groups: Map<string, WatchedGroup>;
}
export interface EntryWatcher {
    addTargets(targets: Targets): void;
    departed(): boolean;
    dispose(): void;
}
export declare function createPurgeSelections(now: () => number): {
    issue: (call: AgentCall, targets: Targets, lifetime: AbortSignal) => {
        status: string;
        selectionCode: string;
        groupCount: number;
        expiresIn: number;
        deleted: boolean;
    };
    find: (code: string) => Selection | undefined;
    invalidate: (ids: readonly string[]) => void;
    watch: (initialIds: readonly string[]) => EntryWatcher;
};
export type PurgeSelections = ReturnType<typeof createPurgeSelections>;
/** 导入跳过不再匹配的组。提交时仍勾选的导入组若有变化，整批停止。 */
export declare function readPurgeSelection(deps: CoreDeps, selection: Selection, rows: readonly TrashEntry[], signal: AbortSignal): Promise<PurgeSelectionWire>;
export declare function guardSelection(deps: DeleteDeps, find: PurgeSelections['find'], code: string, ids: string[], signal: AbortSignal): Promise<DeleteDeps>;
export {};
