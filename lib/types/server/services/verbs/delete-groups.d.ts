import type { CoreDeps } from '../../deps.js';
import type { BatchSessionSnapshot, SubagentMember } from '../../adapters/ports/host-port.js';
import { type OwnershipNode } from '../domain/closure.js';
import type { FilterMoveGuard } from '../../../shared/routes.js';
export interface FilterMoveChecks {
    admit(id: string): void;
    recheck(id: string, workspaceId: string | undefined): Promise<void>;
}
export declare function filterChanged(id: string): import("../../errors.js").VerbError;
/** 维护预览是用户确认的上界。先按批初有效归属整组核对，再在测量后按当前有效归属复核；先前块带走的成员允许缺席。 */
export declare function confirmedMove(ids: readonly string[], guard: FilterMoveGuard, workspaceIds: readonly string[], ownership: readonly OwnershipNode[] | undefined, host: Pick<CoreDeps['host'], 'workspaceOf' | 'hasWorkspaceSession'>): FilterMoveChecks;
/** 批级一次实况读的产物：预测搬走组（预裁决表吃）+ 语料闭包（波次 1 的组判据吃）+ 复用给单条删除的子会话表。 */
interface SessionGroupScan {
    readonly moved: ReadonlyMap<string, readonly string[]>;
    readonly raw: ReadonlyMap<string, readonly string[]>;
    readonly kidsByParent?: ReadonlyMap<string, readonly SubagentMember[]>;
}
/** 入队后已核对的移入范围：跳过二次语料快照与重复标题读，同时显式区分「已核对为缺失的根」与「未预取」。 */
export interface VerifiedDeleteScope {
    readonly members: Readonly<Record<string, readonly SubagentMember[]>>;
    readonly projects: ReadonlyMap<string, string | undefined>;
    readonly titles: ReadonlyMap<string, string>;
}
/** 批级实况读缺席（语料看不见 / 真读失败）时的组判据：人人同一个键 ⇒ 整批退成一条组（串行）。 */
export declare const SERIAL_CHAIN_KEY = "\u6279\u7EA7\u5B9E\u51B5\u8BFB\u7F3A\u5E2D";
/**
 * 已读到的后代表 → 盘上在场预测组：预测「这条跑起来会一起搬走谁」。
 * `moved` = 自己 + 盘上在场的孩子（会被一起搬走的成员）；`raw` = 去重前的语料闭包（**含盘上缺席的孩子**）
 * ——执行期才出现的子目录也在同一组里，同组必须串行，双搬红线不许赌预测对。
 * **写入时预判只管调度**：成员枚举以批级语料读那一刻为准（ADR-0083），批读之后新出现的子会话留给 `GET /orphans`；
 * 第二波按 `movedSessionIds` 裁决。探测本身出错按「在场」收（宁可多算进预测组，
 * 第二波按实况裁决兜底）；全批一趟有界并发（`PRESENCE_PROBE_CONCURRENCY`），结果按 index 落位（`mapLimit`）。
 */
export declare function scanGroupsWith(deps: CoreDeps, wanted: readonly string[], members: BatchSessionSnapshot['members']): Promise<SessionGroupScan>;
/** 预览和执行共用同一套后代闭包与盘上在场判据。执行另在移动前复核活体和目录。 */
export declare function prepareDeleteGroups(deps: CoreDeps, wanted: readonly string[], needsOwnership?: boolean, verifiedScope?: VerifiedDeleteScope): Promise<{
    scan: SessionGroupScan;
    prefetchedRows: ReadonlyMap<string, {
        readonly projectDir: string;
        readonly title: string;
    }> | undefined;
    ownership: readonly OwnershipNode[] | undefined;
}>;
export {};
