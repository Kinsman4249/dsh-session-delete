/**
 * 逐条 `/apply` 的写入链一个家：座位只拥有「这次是谁在写、交哪些材质、闸在哪」，七个座位共用同一条
 * 生命周期与**按 action 的收尾顺序**（收尾一个家是 ADR-0013，闸面用判别联合）。面板重读与清空回收站
 * 的收尾住 `use-trash-query.ts`。闸包住整趟：给了 `gate` 就把 apply → settle → refresh 一起包进去——
 * refresh 落在闸外时旧清单还在屏上，同一个动作能被再点一次；被挡回的那趟什么都不落地，交回 blocked。
 */
import type { Translate } from '../../lib/copy.js';
import type { ClientScene } from '../../scene.js';
import type { BusyGate, GateRun } from './busy-gate.js';
import type { OneShotDeps, TrashEntryLike } from '../../api/remote.js';
import type { PickItem } from '../../state/batch-selection-store.js';
import { type ReceiptSummary } from '../../api/receipt.js';
import { type UndoNotice } from '../../state/undo-notices.js';
import type { RemoteFailure } from '../../../shared/wire.js';
import type { ApplyAction, FilterMoveGuard } from '../../../shared/routes.js';
/** 有座位的动作：写入链只服务这四支；新增动作默认落进这里，穷尽闸会编译错直到补上它的收尾。 */
export type SeatedAction = Exclude<ApplyAction, 'count' | 'orphan-clean'>;
/** 一次写入结局的成功支：渲染无关的事实（`SettledFacts`）加 `ok` 判别。 */
export type WriteSuccess<A extends SeatedAction> = SettledFacts<A> & {
    readonly ok: true;
};
/** 一次写入结局的顶层失败支：信封就没成，逐条无从判读。 */
export interface WriteFailure<A extends SeatedAction> {
    readonly ok: false;
    readonly action: A;
    readonly ids: readonly string[];
    readonly failure: RemoteFailure;
    /** 顶层失败时同一句原文铺到每个请求 id。 */
    readonly failures: ReadonlyMap<string, string>;
}
export type WriteOutcome<A extends SeatedAction = SeatedAction> = WriteSuccess<A> | WriteFailure<A>;
/** 一次写入的逐条失败落点：座位负责「apply 前清旧原文、跑完按 id 铺回这一趟失败」；被挡回的那趟
 *  也清过旧原文，**blocked 的界面分支仍留调用方**（收不收框、动不动勾选是各面的呈现）。 */
export interface FailureSink {
    /** 进入动作时清掉这些 id 的旧失败原文（同一 id 去重保序后调用；被闸挡回也调用）。 */
    clear(ids: readonly string[]): void;
    /** 这一趟的逐条失败表（信封成功或顶层失败都交；没有失败时是空 Map）。被挡回时不调用。 */
    set(failures: ReadonlyMap<string, string>): void;
}
/** 会话行菜单的单条移入座位：一条会话、`single` 读法、成功发单条撤销横幅。`value` 是这条的失败原文，
 *  `null` = 跑了且无失败；调用方据此发布裸失败提示。 */
export declare function deleteSessionFromMenu(deps: OneShotDeps, input: PickItem & {
    failureSink?: FailureSink;
    refresh?: () => void | Promise<void>;
}, gate: Pick<BusyGate, 'around'>, scene?: ClientScene): Promise<GateRun<string | null>>;
/** 批量移入座位（多选浮条与归档档页脚共用）：撤销名单只收 ok 支的条目 id；被挡回时调用方
 *  不许照着它收缩名单——那会吞掉在飞那一趟的结果。 */
export declare function deleteSessionsFromBatch(deps: OneShotDeps, ids: readonly string[], gate: Pick<BusyGate, 'around'>, failureSink?: FailureSink, refresh?: () => void | Promise<void>, scene?: ClientScene): Promise<GateRun<ReadonlyMap<string, string>>>;
/** 维护卡「按条件移入回收站」的批量座位：与批量移入共用同一条写链与 settlement（`afterDelete` /
 *  清册失效 / 逐条失败表），但**不发布撤销横幅**——维护卡是跨块的收敛执行，结果由它自己的结果块收敛；
 *  也不接面板闸：维护卡用自己的在飞状态挡重入。分块调用可传 `deferInvalidate: true`，把
 *  `invalidateTrash()` 收口到整趟全部块结束后统一触发一次，避免块间插队触发 `GET /list`。 */
export declare function moveSessionsFromMaintenance(deps: OneShotDeps, ids: readonly string[], refresh?: (outcome: WriteOutcome<'delete'>) => void | Promise<void>, options?: {
    readonly deferInvalidate?: boolean;
    readonly filterGuard?: FilterMoveGuard;
}, scene?: ClientScene): Promise<WriteOutcome<'delete'>>;
/** 外部恢复座位：闸在调用方，座位不传（双套会让外层 busy 提前落）；多条失败横幅要说清条数与去重
 *  原因（只显第一条会把其余折没）。座位**不传 `dismissUndo`**——部分失败的回滚会先熄灭横幅，随后
 *  `failNotice` 因 `ownsNotice` 落空而吞掉失败原文。 */
export declare function restoreFromUndo(deps: OneShotDeps, notice: UndoNotice, t: Translate, scene?: ClientScene): Promise<void>;
/** 面板两个 `/apply` 座位共用的那一半：依赖、条目 id、闸、重读与账本失效。 */
interface PanelWriteInput<A extends 'restore' | 'purge'> {
    guard?: {
        readonly selectionCode: string;
    } | undefined;
    deps: OneShotDeps;
    ids: readonly string[];
    gate: BusyGate;
    scene?: ClientScene | undefined;
    /** 属性声明：这两枚回调被摘下来交给 `runWrite`，实现不读 `this`。 */
    refreshAfterWrite: (outcome: WriteOutcome<A>) => Promise<void>;
    writeSucceeded: (ids: readonly string[]) => void;
    /** 逐条失败的落点（面板自己的行失败表）：清旧原文 / 铺这一趟的失败由座位执行。 */
    failureSink?: FailureSink;
}
/** 面板恢复另要两样：单条读法，以及 already-gone 回执缺行时反查 sessionId 的当前清单。 */
interface PanelRestoreInput extends PanelWriteInput<'restore'> {
    single?: boolean;
    entries: readonly TrashEntryLike[] | null;
}
/** 面板恢复座位：面板已替这条完成「回来」的结算 ⇒ `panelSeat`；被闸占着时交回 blocked，
 *  面板照它什么都不改（连点不发第二条）。 */
export declare function restoreFromPanel(input: PanelRestoreInput): Promise<GateRun<WriteOutcome<'restore'>>>;
/** 面板彻底删除座位：永久删除也让指向这些条目的撤销横幅熄灭（settlement 的 purge 支负责）。 */
export declare function purgeFromPanel(input: PanelWriteInput<'purge'>): Promise<GateRun<WriteOutcome<'purge'>>>;
/** 解除归档座位（幂等、无撤销座位）：被闸占着时交回 blocked，这一趟不改任何界面后果。
 *  没有跨槽位收尾——归档清单重读归调用方的 `refresh`（只戳失效台，失效链住 `archive-store`）。 */
export declare function unarchiveFromArchiveTab(input: {
    deps: OneShotDeps;
    ids: readonly string[];
    gate: BusyGate;
    scene?: ClientScene | undefined;
    refresh: (outcome: WriteOutcome<'unarchive'>) => void | Promise<void>;
    /** 逐条失败的落点（归档档自己的行失败表）：清旧原文 / 铺这一趟的失败由座位执行。 */
    failureSink?: FailureSink;
}): Promise<GateRun<WriteOutcome<'unarchive'>>>;
/** 一次写入里与渲染无关的那部分：动作、请求 id、唯一的那份回执摘要，以及逐条失败原文
 *  （failed / neutral / missing，按 id；失败表的唯一落点，摘要只带聚合与落地 id）。 */
interface SettledFacts<A extends SeatedAction> {
    readonly action: A;
    readonly ids: readonly string[];
    readonly summary: ReceiptSummary;
    readonly failures: ReadonlyMap<string, string>;
}
export {};
