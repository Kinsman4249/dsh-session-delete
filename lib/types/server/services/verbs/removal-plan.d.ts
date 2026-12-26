/**
 * 永久删除的**只读计划**：测量目录 / 字节 / 账本归属、筛盘上后代、组计划与清册计划。
 * 计划函数不动盘；活体准入在计划阶段、任何写之前完成（首笔写前再复查一次，ADR-0027）。
 */
import { type TrashEntry } from '../trash/entry.js';
import type { TrashGroupView } from '../trash/groups.js';
import type { SubagentMember } from '../../adapters/ports/host-port.js';
import type { CoreDeps } from '../../deps.js';
export interface MeasuredMemberDir {
    readonly dir: string;
    readonly bytes: number;
}
/** 一条成员被删之前要记下的三件：目录、字节、账本归属（缺席 = 未分组）。`/list` 的只读计划不吃它（零账本读）。 */
export interface PlannedMemberRemoval {
    readonly sessionId: string;
    readonly dir: string;
    readonly bytes: number;
    readonly workspaceId?: string;
}
/** 递归测量遇到 ENOENT 时，预览可按缺席处理，删除计划必须复核根目录（ADR-0078）。 */
type DirRacePolicy = 'absent' | 'throw';
/** 成员的盘上目录与字节（扫描、清单与 purge 共用一条口径）；目录缺席回 `undefined`，不拿旧读数冒充盘上残留。
 *  `race` 决定递归 ENOENT 的处置：读路径 `'absent'`，删除计划 `'throw'`。 */
export declare function measureMemberDir(deps: CoreDeps, member: {
    readonly sessionId: string;
    readonly projectDir: string;
}, race: DirRacePolicy): Promise<MeasuredMemberDir | undefined>;
/** 一条成员的**测量**读数：身份两格 + 目录 + 实测字节；没有账本归属格（归属只有 `delete` 动词才读）。 */
export interface MeasuredMember {
    readonly sessionId: string;
    readonly projectDir: string;
    readonly dir: string;
    readonly bytes: number;
}
/** 只测量目录与字节，跳过缺席的成员。预览不需要账本归属，逐个查归属会增加宿主调用，查询失败还会阻断预览。 */
export declare function measureMembers(deps: CoreDeps, members: readonly {
    readonly sessionId: string;
    readonly projectDir: string;
}[], race: DirRacePolicy, signal?: AbortSignal): Promise<MeasuredMember[]>;
/** 回收站里的一条要删的行：目录、在不在、实测字节（缺席 = 0）。purge 与释放量预览都由它量。 */
export interface PlannedTrashRow {
    readonly entry: TrashEntry;
    readonly dir: string;
    readonly present: boolean;
    readonly bytes: number;
}
/** 一份清册快照里的会话 id 集（bare 归一）。批量面一次算好、多处复用，避免每个组重建一份 n 行的 Set。 */
export declare function manifestSessionIds(rows: readonly TrashEntry[]): ReadonlySet<string>;
/**
 * 盘上后代的选择判据（purge 的批级入口）：把一次 `subagentMembersOf` 的读数按**一个组的父名单**切候选。
 * 组内仍走 `firstByBare`（同一条会话的两种写法只算一次）；批级一次读的调用方按组各调一次，判据与逐组读完全同一份。
 */
export declare function strandedMembersFrom(read: Record<string, readonly SubagentMember[]>, manifestIds: ReadonlySet<string>, parentIds: readonly string[]): SubagentMember[];
/** 列表读的一组：只有计数与清册快照合计（O(行)），零递归 `sizeOfDir`。
 *  `strandedCount` 仍过一遍 `exists`（单次 stat、不递归），保住「盘上已删的幽灵后代不计数」的既有口径。 */
export interface GroupPlan extends TrashGroupView {
    /** 清册快照合计：父 + 在册孩子的 `sizeBytes`。**不是**盘上实测，也不是「可释放」。 */
    readonly groupBytes: number;
    readonly subagentCount: number;
    readonly strandedCount: number;
}
/**
 * `/list` 的默认读：一行 = 一组的计数 + 清册快照合计。**不量盘**（零 `sizeOfDir`）；盘上后代只问一次
 * `exists` 判在不在。复杂度 O(行)，不随回收站内文件总数增长（ADR-0094）。
 */
export declare function planGroups(deps: CoreDeps, rows: readonly TrashEntry[], groups: readonly TrashGroupView[]): Promise<GroupPlan[]>;
/** 释放量预览的一组：`releaseBytes` 是这一组**实测**会释放的字节；`members` 是测量读数（无账本归属格）。 */
export interface VisibleTrashGroup extends TrashGroupView {
    readonly trash: readonly PlannedTrashRow[];
    readonly members: readonly MeasuredMember[];
    readonly releaseBytes: number;
    readonly subagentBytes: number;
    readonly strandedBytes: number;
    readonly strandedCount: number;
}
/**
 * `/release-preview` 按选中的组实测回收站目录与成员目录，和 purge 共用测量逻辑（ADR-0094）。
 * 盘上后代经 `selectStrandedMembers` 选出；目录不在的成员不进 `members`。成员测量**零账本读**。
 * 回收站行/组内孩子有界 8、成员候选拍平有界 16；输出按 `groups` 原序（`mapLimit` 按 index 落位），首个失败原样抛。
 */
export declare function measureGroups(deps: CoreDeps, rows: readonly TrashEntry[], groups: readonly TrashGroupView[], ids?: readonly string[], signal?: AbortSignal): Promise<VisibleTrashGroup[]>;
/** 保留全量实测入口供既有测例使用。`/list` 走 {@link planGroups}，预览按选中组调用 {@link measureGroups}。 */
export declare function planVisibleTrash(deps: CoreDeps, rows: readonly TrashEntry[], groups: readonly TrashGroupView[]): Promise<VisibleTrashGroup[]>;
/** 一次永久删除的只读计划：哪些目录要删、各自实测多少字节、哪些会话要先摘归档集。`kind` 同时决定执行器在**删目录阶段**
 *  失败时交不交部分回执：`trash` 不带、`orphan` 带 `{removed, freedBytes, failedSessionId}`——回执与 `kind` 在生产里 1:1，
 *  所以由它派生，不另存一份会跟它漂移的字段。 */
export interface RemovalPlan {
    readonly kind: 'trash' | 'orphan';
    readonly trash: readonly PlannedTrashRow[];
    readonly members: readonly PlannedMemberRemoval[];
    readonly unarchive: readonly string[];
    /** 计划量到的合计；成功回执的 freedBytes 只念它。 */
    readonly bytes: number;
    /** 本组被删目录（附件候选来源）：批驱动拿它喂 `planBatchImageAttachmentRemoval`（一次批一扫）。
     *  附件字节**不进** `bytes`（那是会话目录的释放量）；附件读数单独走批尾的回执。 */
    readonly attachmentDirs: readonly string[];
}
/**
 * purge 的删除计划：`targets` 由调用方按组语义选好，这里只量、只筛、只查活体。**计划函数是执行前的第一道闸**——
 * 计划与第一笔写之间的窗口由 `executeRemoval` 在首笔写前复查。
 *
 * - `trash` 按 targets 原序逐个实测（目录缺席的行 `present:false` / 0 字节，但清册行仍要摘）；盘上后代经 `selectStrandedMembers` 选出。
 * - `members` 只收盘上还有目录的成员；`unarchive` = targets + 这些成员（只摘真要碰的 id）。
 * - `attachmentDirs` = 本组被删目录（附件候选来源），独占判定提到批级（`planBatchImageAttachmentRemoval` 一次扫描）。
 * - 活体准入在量目录与任何写之前逐个查 targets 与**全部枚举到的**盘上后代；没有跳过它的开关（执行器首笔写前还会复查）。
 * - `sessionQuery` 缺席 ⇒ members 为空、不抛（盘上残留留给 `GET /orphans` 兜底）。
 * - `candidates` 给了就跳过本组那次宿主读（批量入口批首一次 `subagentMembersOf` 后按组切好传进来）；
 *   没给则照旧只为本组问一次，逐组调用语义不变。
 */
export declare function planTrashRemoval(deps: CoreDeps, rows: readonly TrashEntry[], targets: readonly TrashEntry[], 
/** 批量入口一次算好的清册 id 集；单条/直接调用缺省按 `rows` 现算。 */
manifestIds?: ReadonlySet<string>, 
/** 批级预读的盘上后代（`strandedMembersFrom` 按本组切好）；缺席 = 本组自己问宿主。 */
candidates?: readonly SubagentMember[]): Promise<RemovalPlan>;
/**
 * 第二波补跑面的附件候选目录（ADR-0070 决定 5）：一组**未来会删**的目录 = 行目录 + 盘上残离子会话目录。
 * 与 `planTrashRemoval` 的区别只是不过闸、不补账本：计划期被活体准入拒掉的组，它的挂起条目仍可能在第二波
 * 补跑成功；批级扫描必须提前把这批目录喂进去，否则它们的独占图片永远进不了尾的候选面。多喂不会多删——
 * 尾的复核以盘上剩余引用为准，没删掉的目录自动保留（附件红线不靠预测兜）。
 * 盘上后代读不出时 `complete: false`、只交行目录：调用方要据此把该组的第二波补跑判失败（留着让人重试），
 * 不能让它删掉一批没进过扫描面的目录——那才是孤儿附件的来源。
 */
export declare function plannedAttachmentDirs(deps: CoreDeps, rows: readonly TrashEntry[], targets: readonly TrashEntry[], 
/** 同 `planTrashRemoval`：批量入口一次算好传进来。 */
manifestIds?: ReadonlySet<string>): Promise<{
    readonly dirs: readonly string[];
    readonly complete: boolean;
}>;
/**
 * orphan-clean 的删除计划：成员是调用方扫出来的传递闭包（`orphanGroupsOf`）。
 * - `members` 只收盘上还有目录的成员，`bytes` 只算这些实测值；`unarchive` 覆盖**全部传入成员**（含目录缺席）——
 *   它们可能还挂在归档集里，重试时不会再长出一条幽灵 id。
 * - live 准入覆盖**全部传入成员**（含目录缺席）：任一在跑就整组拒绝。`attachmentDirs` = 本组被删目录，独占判定在批级做。
 * - 回执由 `kind:'orphan'` 派生：删目录阶段失败时执行器交回 `{removed, freedBytes, failedSessionId}`。
 */
export declare function planOrphanRemoval(deps: CoreDeps, members: readonly {
    readonly sessionId: string;
    readonly projectDir: string;
}[]): Promise<RemovalPlan>;
export {};
