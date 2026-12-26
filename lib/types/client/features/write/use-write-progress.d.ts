import type { WriteProgressAction, WriteProgressStep } from '../../../shared/wire.js';
import type { ProgressDeps } from '../../api/remote.js';
/** 轮询周期 300ms：够密到 k/N 的推进看得见，够疏到不跟自己那趟写抢盘（口径裁定，不随配置走）。 */
export declare const PROGRESS_POLL_MS = 300;
/** 认领结果的界面脸：`own` 才带 k/N 与步骤（原样来自快照，不折算百分比——假进度是反目标）；
 *  动作码随脸走——渲染端不再从调用处二次传身份（face 与 action 本是一件事的两格）。 */
export type WriteProgressFace = {
    readonly kind: 'own';
    readonly action: WriteProgressAction;
    readonly done: number;
    readonly total: number;
    readonly step: WriteProgressStep;
    readonly startedAt: number;
    readonly localStartedAt: number;
} | {
    readonly kind: 'queued';
};
/**
 * 在飞写的进度面：`flying` 为真才轮询（写不飞不轮，不白打 `/progress`）；返回 `null` 时调用方出
 * 兜底忙碌文案。轮询是 `setInterval` + 首帧立即拉一次，**单票在飞**（在飞 tick 跳过、不作废票）；
 * `flying` 落 false 时清计时器、换代丢弃在飞结果、连快照一起收掉——下一趟在飞前，上一趟的 k/N 不许冒头。
 */
export declare function useWriteProgress(deps: ProgressDeps, own: {
    readonly action: WriteProgressAction;
    readonly ids: readonly string[];
}, flying: boolean): WriteProgressFace | null;
