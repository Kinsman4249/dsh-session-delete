/** Agent 写授权只限定本批的可操作范围，组语义与实际写入仍由原有动词负责。 */
import type { CoreDeps, DeleteDeps } from '../../deps.js';
import type { SubagentMember } from '../../adapters/ports/host-port.js';
import type { TrashEntry } from '../trash/entry.js';
import type { VerifiedDeleteScope } from './delete-groups.js';
/** 只承载可交给模型的拒绝原因，不拼接宿主异常。 */
export declare class AgentScopeError extends Error {
}
type Operation = 'preview' | 'trash' | 'restore' | 'purge';
interface Target extends SubagentMember {
    readonly title: string;
    readonly entryId?: string;
    readonly deletedAt?: number;
    readonly groupId?: string;
    /** 清册行的目录字节（根与在册子会话有；盘上残留后代没有）——确认卡只读透传，不再量盘。 */
    readonly sizeBytes?: number;
}
export interface AgentCall {
    readonly action: Operation;
    readonly caller: string;
    readonly ids: readonly string[];
    readonly signal: AbortSignal;
}
/** 审批前只读索引。进入写队列后先对账，复核用的清册与后代闭包直接交给写动词，不让二次查询扩大范围。 */
export declare function agentScope(deps: DeleteDeps, call: AgentCall, executing: boolean): Promise<{
    scoped: DeleteDeps;
    deleteScope?: VerifiedDeleteScope;
    targets: {
        id: string;
        members: Target[];
    }[];
}>;
/** 调用方给的会话 ID 里哪些已在回收站；清册行与回收站目录都算，两边按 bareSessionId 归一（两代宿主写法通用）。 */
export declare function trashedSessionIdsOf(deps: CoreDeps, ids: readonly string[]): Promise<ReadonlySet<string>>;
/** 查码只持有 core 读面；带清单的手动操作复核同一批成员，并把限定过的依赖交还给原写路径。 */
export declare function scopeFromRows<D extends CoreDeps>(deps: D, call: AgentCall, rows: readonly TrashEntry[], manualIds?: readonly string[], options?: {
    readonly skipInvalidGroups?: boolean;
}): Promise<{
    scoped: D;
    deleteScope?: VerifiedDeleteScope;
    targets: {
        id: string;
        members: Target[];
    }[];
}>;
export {};
