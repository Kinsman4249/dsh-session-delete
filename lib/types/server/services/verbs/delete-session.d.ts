import { type TrashEntry } from '../trash/entry.js';
import type { DeleteSessionDeps } from '../../deps.js';
import type { SubagentMember } from '../../adapters/ports/host-port.js';
import type { ManifestBatch } from '../trash/manifest.js';
import type { FilterMoveChecks } from './delete-groups.js';
export interface DeleteResult {
    readonly entry: TrashEntry;
    /** 这一次真的搬进回收站的成员（父 + 盘上存在的孩子）；批量层用它建同批已带走集。 */
    readonly movedSessionIds: readonly string[];
}
/** 批尾撤销时交回实际搬回去的清册 id。仍留在回收站的目录必须保留其登记。 */
export type CommitRollback = (restored: string[]) => Promise<never>;
/** 批量移入回收站传入的批级预取读数：存在时跳过逐条重复问宿主，不影响准入与回滚语义。
 *  `kids` 是批级语料读的成员枚举结果；批读之后才出现的子会话不在预取里，留给 `GET /orphans`（ADR-0083）。 */
export interface DeleteSessionPrefetch {
    readonly kids?: readonly SubagentMember[];
    readonly projectDir?: string;
    /** 已核对过组根目录：为 true 时即使 `projectDir` 缺席也不再回查宿主（缺失根不得重新查成存在）。 */
    readonly projectDirVerified?: boolean;
    readonly title?: string;
    /** 本批已核对的成员标题表（覆盖根与子会话），存在对应键时跳过重复 `titleOf`。 */
    readonly titles?: ReadonlyMap<string, string>;
    /** 批内共享的回收站根建目录闸：第一次真建、之后空转；失败不缓存（下一条会再试）。 */
    readonly ensureTrashRoot?: () => Promise<void>;
    /** 批内共享的清册缓冲（ADR-0087）：批量搬移把每条一次原子写收成一段一次写；单条调用传缺席。 */
    readonly manifestBatch?: ManifestBatch;
    /** 清册写入失败可能晚于整组搬完，批尾再按原组撤销。 */
    readonly onCommitFailure?: (rollback: CommitRollback) => void;
    /** 仅维护筛选带着确认范围。 */
    readonly confirm?: FilterMoveChecks;
    /** 批内只摘活体，批尾按实际归位和离场的成员分别通告。 */
    readonly deferred?: {
        gone: Set<string>;
        back: Set<string>;
    };
}
/**
 * **移入回收站**（线上动作名仍是 `delete`），**按组走**：用户点掉一条父会话时宿主把 `origin:"subagent"` / `"side"` 的孩子藏了 ⇒ 那些目录既看不见也继续占字节，
 * 所以父在盘上的孩子一起搬进来，各自一行，清册用 `parentEntryId` 记归属。
 *
 * 三段，顺序承重（成员循环与整组回滚住 `verbs/move-group.ts`）：
 * ① **先点组、先验活体**（一个字节都不写）：任一成员在跑就整组拒绝，不替用户终止活体，也不留半套；
 * ② **逐个搬**：每个成员一份 `journal`（`member-journal.ts`），搬不动时它自己退回已做成的步骤；
 * ③ **组级回滚**：某成员搬不动时把已搬进去的按相反顺序退回原处，失败照抛——不留"半组在回收站、半组在原地"。
 *
 * interface 只有**一个 id**：批量的性质与组语义都不在这里（`batch.ts` / `trash/groups.ts`）；
 * 结果带回这次真的搬走的整组（`movedSessionIds`）——内部数据，不靠回调借用动词的手。
 */
export declare function deleteSession(deps: DeleteSessionDeps): (sessionId: string, prefetched?: DeleteSessionPrefetch) => Promise<DeleteResult>;
