/**
 * 永久删除的**执行器**：按计划动盘、回执读数、批级附件尾。准入在执行首笔写前再查一次。
 */
import { type AttachmentRemovalDeps, type BatchAttachmentPlan, type RemovalSkipReason } from '../trash/attachments.js';
import type { RemovalDeps } from '../../deps.js';
import { type AttachmentCleanupWire } from '../../../shared/wire.js';
import type { RemovalPlan } from './removal-plan.js';
/** 一次永久删除的成功回执：条数与计划合计字节（purge 与 orphan-clean 共用这一形状）。
 *  附件读数不在这里——那是批级尾的读数，由批驱动合成进逐条回执。 */
export interface RemovalStats {
    readonly removed: number;
    readonly freedBytes: number;
}
/**
 * 执行器的窄面：把一份计划动成盘、把 `RemovalStats` 交回来。删的能力（`RemovalDeps`）留在持有它的调用方手里、
 * 按调用点注入，作用域自己够不着。
 */
export type RemovalExecutor = (plan: RemovalPlan) => Promise<RemovalStats>;
/**
 * 按计划执行一次永久删除：不再量，回执的字节念计划（`plan.bytes`）。**准入查两遍**（ADR-0027）：计划期证明成立时没人在跑；
 * 执行器首笔写前用计划里的同一份名单（`plan.unarchive`）复查，补上附件扫描撑开的窗口——失败仍零写入。
 *
 * 顺序：整批摘归档集 → 摘有账本的成员的账本 → 逐条回收站行（在才删目录 → 摘清册行 → 通告离场）→ 逐条盘上成员（删目录 → 通告离场）。
 * 目录删掉就没有"退回去"这回事，中途失败**不回滚目录**；已删的由计数器如实交回。附件对象不在这条管线里——
 * 归批级尾（`executeAttachmentTail`），见文件头注的口径。
 *
 * **账本与工作区归属**（ADR-0077）：摘账本前对每个计划成员复核一次 `workspaceOf`——执行时已无归属就跳过
 * （同批先手已摘 / 用户解绑 / 工作区已删，`detach` 本就是空转），有归属但与计划不一致则响亮失败等重试。
 * 失败出口按 detach 记录的反向顺序，对目录仍在的成员 `attach(..., 'if-unassigned')` 补回原工作区
 * （已删目录 / 用户已重新归组 / 工作区已删都跳过）；回滚失败与归档回滚一样进 `details.rollbackFailures`。
 *
 * **归档态回滚**：`unarchive` 排在所有删除之前，所以失败时目录还在、归档位却已摘。失败出口把**目录还在**的那些按删除前的读数
 * 重新归档（预读 `isArchived`，不按 `wasArchived` 猜），目录不在的跳过——否则会造幽灵 id。回滚失败走 `details.rollbackFailures`（ADR-0040）。
 *
 * 失败形状：`kind:'orphan'` ⇒ `io` + `{removed, freedBytes, failedSessionId}`，不伪装成整组没动；`kind:'trash'` ⇒ 同一个标签、不带 details；
 * orphan-clean 的归档实况预读 / unarchive / detach 原样抛出；归档回滚不干净时原错误带 `details.rollbackFailures`。
 * 通告只经 `member-presence`，不在这里另写一份。
 */
export declare function executeRemoval(deps: RemovalDeps, plan: RemovalPlan, 
/** `/empty` 的 k/N 按行：每条**回收站行**处理完（成功或失败）调一次；盘上成员不调
 *  （`/empty` 的 total 只数行）。批驱动按 id tick 自己的条目级进度、不传这一格，杜绝双计。 */
options?: {
    onRowDone?: () => void;
}): Promise<RemovalStats>;
/** 批尾按组归出的附件读数（对象实况，不含 `skipped`——那是批级一句话，不拆）。 */
export interface AttachmentGroupReading {
    readonly removed: number;
    readonly freedBytes: number;
    readonly failed: number;
}
/** 批级附件尾的回执：`run` 是全批合计（含 `skipped` 原文），`byGroupRun` 供批驱动拆回逐条读数
 *  （失败对象已经按组记在它的 `failed` 格里，不另开一张表）；`recheckSkipped` 只在执行期复核读不出时给——
 *  per-id 合成按这格结构化地挂原因，不拿合计句的子串当判据（判据的家只有一个，文案改一个字都不该改语义）。 */
export interface AttachmentTailResult {
    readonly run: AttachmentCleanupWire;
    readonly byGroupRun: ReadonlyMap<string, AttachmentGroupReading>;
    readonly recheckSkipped?: string;
    /** 缓存整批只失效一次，残留提示归首个确实删掉图片的组。 */
    readonly cacheSkip?: {
        readonly groupId: string;
        readonly reason: RemovalSkipReason;
    };
}
/**
 * 批级附件尾：整批**一次**复核（ADR-0041）+ 删除，在**全部组执行完之后**跑。
 * **尾只带走真删掉的目录的独占副本**：引用扫描以剩余引用源为判据 ⇒ 失败组没删掉的目录仍在扫描面里，
 * 它们的附件自动保留；已删掉的目录的独占图片 / 普通文件随尾清掉——附件红线「附件只随永久删除清」在失败路径上不再漏成孤儿。
 * 复核与删除的顺序一格不换：先 `recheckAttachmentRemovalExclusivity` 再 `executeAttachmentRemoval`；
 * 复核剔除的对象不进任何组读数（没删就没读数），删除失败的按组计入 `byGroupRun.failed`（只记失败对象）。
 * 对象单归属沿用计划期的 `byGroup`（先到先得）⇒ 批内各组读数相加 = `run` 的合计，不双计。
 * `run.skipped` 原样带回计划期与复核两段原因——skipped 原文是 fail-closed 的用户可见落点（ADR-0041），不许丢。
 */
export declare function executeAttachmentTail(deps: AttachmentRemovalDeps, batch: BatchAttachmentPlan): Promise<AttachmentTailResult>;
