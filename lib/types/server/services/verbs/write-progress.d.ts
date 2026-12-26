import type { WriteProgressAction, WriteProgressStep, WriteProgressWire } from '../../../shared/wire.js';
/** 写动作往记录上 tick 的面：步骤进入与条目完成两个粒度，各动自己那一格。 */
export interface WriteProgressRecorder {
    /** 覆盖式置 running：新的一趟身份与总数进来，进度从 0 起步。 */
    begin(action: WriteProgressAction, ids: readonly string[], total: number): void;
    /** 只改步骤码；k/N 那两格归 `advance` 与 `begin`。 */
    step(step: WriteProgressStep): void;
    /** 完成条目加一；并发下一次 tick 也只增一，越过 `total` 封顶（done 与已处理条数同义）。 */
    advance(): void;
    /** 落定回 idle；成败都收尾——失败面另有信封，进度不是第二本账。 */
    finish(): void;
}
export declare function createProgressScope(): <T>(task: () => T) => T;
export declare const writeProgress: WriteProgressRecorder;
/** 当前快照：`/progress` 行只从这一面取数，写面归 {@link writeProgress}。
 *  交出的快照在**结构上**不可变：running 支连 `ids` 一起拷贝，读方改到的只是自己那份。 */
export declare function readWriteProgress(): WriteProgressWire;
/** 回 idle：测试每例复位用（生产靠进程生命周期自然回 idle，组合根不调用）。 */
export declare function resetWriteProgress(): void;
