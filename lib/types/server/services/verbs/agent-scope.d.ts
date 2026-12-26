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
