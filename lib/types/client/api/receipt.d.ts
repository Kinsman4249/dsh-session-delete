import type { Translate } from '../lib/copy.js';
import { type ApplyOutcome, type ApplyValueByAction, type AttachmentCleanupWire, type RemoteFailure } from '../../shared/wire.js';
import type { ApplyAction } from '../../shared/routes.js';
/**
 * 一条 `/apply` 结果对一个请求 id 的含义（各写入面不许再各自推导）：缺 id 是通道错误，`null` 是幂等成功，
 * orphan-clean 的 `not-found` 是中性提示，**N=1 的 `null` 是协议错**；`applyOne` 与 `runWrite` 只消费同一份 verdict。
 */
export type ReceiptVerdict<A extends ApplyAction> = {
    readonly kind: 'ok';
    readonly id: string;
    readonly value: Exclude<ApplyValueByAction[A], null>;
} | {
    readonly kind: 'already-gone';
    readonly id: string;
} | {
    readonly kind: 'failed';
    readonly id: string;
    readonly error: RemoteFailure;
} | {
    readonly kind: 'neutral';
    readonly id: string;
    readonly error: RemoteFailure;
} | {
    readonly kind: 'missing';
    readonly id: string;
    readonly message: string;
};
export interface Receipt<A extends ApplyAction> {
    readonly action: A;
    readonly verdicts: readonly ReceiptVerdict<A>[];
    readonly byId: ReadonlyMap<string, ReceiptVerdict<A>>;
}
/** 浏览器半自己的未分类诊断码（通道打不通 / 非信封 / 单条协议错）。它不过线，线上失败码仍归 `shared/errors.ts`。 */
export declare const CLIENT_UNKNOWN_CODE = "client/unknown";
export interface ReceiptOptions {
    readonly single?: boolean;
}
export type SingleReceiptVerdict<A extends ApplyAction> = Exclude<ReceiptVerdict<A>, {
    kind: 'already-gone';
}>;
export interface SingleReceipt<A extends ApplyAction> {
    readonly verdicts: readonly SingleReceiptVerdict<A>[];
    readonly byId: ReadonlyMap<string, SingleReceiptVerdict<A>>;
}
export declare function missingOutcomeMessage(action: ApplyAction, id: string): string;
export type FailureVerdict<A extends ApplyAction> = Extract<ReceiptVerdict<A>, {
    kind: 'failed' | 'neutral' | 'missing';
}>;
export declare function failureMessage<A extends ApplyAction>(verdict: FailureVerdict<A>): string;
export declare function readReceipt<A extends ApplyAction>(action: A, requestedIds: readonly string[], outcomes: readonly ApplyOutcome[], options?: ReceiptOptions): Receipt<A>;
/** N=1 读法：`null` 折成协议错，类型面因此不含 `already-gone`（运行期不会产出，过滤只服务类型收窄）。 */
export declare function readSingleReceipt<A extends ApplyAction>(action: A, id: string, outcomes: readonly ApplyOutcome[]): SingleReceipt<A>;
/** 一次写入回执的唯一读法：成功 / 失败 / 中性 / 部分计数 / 落地 id 都从这里出，座位与收尾不再各自 walk `verdicts`。 */
export interface ReceiptSummary {
    /** 移入动作的实际成员数。随组已带走的 null 回执不重复计入。 */
    readonly movedCount?: number;
    readonly successIds: readonly string[];
    readonly neutralIds: readonly string[];
    /** failed + missing（通道没回）；neutral 单独在 `neutralIds`。 */
    readonly failed: readonly {
        readonly id: string;
        readonly error: RemoteFailure;
    }[];
    /** 部分计数只住这里：只累加 failed 的 `details`（"删了一半才炸"的释放量）；neutral / missing 不参与。 */
    readonly partial: {
        readonly removed: number;
        readonly freedBytes: number;
    };
    /** 真正落地的 id，域由 `action` 定：delete = 条目 id，restore = 会话 id，其余恒空（两个域不混）。 */
    readonly landedIds: readonly string[];
    /** 带**已归档**标记的落地条目（entry 域）：撤销回「归档」而非会话列表，撤销文案据此改口（ADR-0060）。 */
    readonly landedArchivedIds: readonly string[];
    readonly anySuccess: boolean;
    /** purge / orphan-clean 的附件读数，按批相加（成功回执 + 失败条 `details` 的同一格）；`skipped` 按出现序分段去重后用 `ATTACHMENT_SKIPPED_SEPARATOR` 拼接。没有读数时缺席——不拿零冒充「清过」。 */
    readonly attachmentCleanup?: AttachmentCleanupWire;
}
/** 摘要派生的两样产物：聚合摘要与逐条失败原文（失败表只挂在成功支上，摘要不另存）。 */
export interface ReceiptRead {
    readonly summary: ReceiptSummary;
    readonly failures: ReadonlyMap<string, string>;
}
/**
 * 附件清理回执的「跳过半句」：`skipped` 是"为什么没敢清"而非失败——原因上屏，`removed > 0` 说「部分」，`failed` 件数追加句尾。
 * 面板的附件栏目与孤儿会话清理共用这一判据；没 `skipped` 回 `null`（后半句口径归调用方）。
 */
export declare function attachmentSkippedSentence(a: AttachmentCleanupWire, t: Translate): string | null;
export declare function summarizeReceipt<A extends ApplyAction>(receipt: Receipt<A>, sessionIdOfEntry?: (entryId: string) => string | undefined): ReceiptRead;
/** delete / restore 成功支的条目 id（purge / count 的值跳过）；already-gone 是「同批前一条已带走」的幂等条，不单列。 */
export declare function landedEntryIds<A extends ApplyAction>(receipt: Receipt<A>): string[];
/** restore 回执里真正回盘的会话 id：`ok` 取 `sessionId`，`already-gone` 由调用方按条目查找兜底。 */
export declare function restoredSessionIds<A extends ApplyAction>(receipt: Receipt<A>, sessionIdOfEntry?: (entryId: string) => string | undefined): string[];
