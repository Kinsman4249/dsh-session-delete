import type { RemoteOutcome } from '../../api/remote.js';
/** 一段在飞的动作：检查只读，清理会写。状态行靠它分开说「检查中…」与「清理中…」；`null` = 空闲。 */
export type MaintenancePhase = 'scanning' | 'cleaning';
/** 检查的落地面：失败句由各段自己拼（`text`），机器只负责在赢票之后把它摆上屏。 */
export type MaintenanceScanOutcome<R> = {
    readonly ok: true;
    readonly value: R;
} | {
    readonly ok: false;
    readonly text: string;
};
/** 一段维护交给界面的全部：四份读数、一个确认框、一档忙碌，加四个动作。 */
export interface MaintenanceSectionView<R> {
    /** `null` = 还没检查（或上一次检查失败——失败在 `failure` 单独一格，不折成零条）。 */
    readonly report: R | null;
    readonly failure: string | null;
    /** 「这一组已经不在」/ 上一趟清理的回执——不是失败：单独一条中性提示。 */
    readonly notice: string | null;
    /** 同一次清理顺带产生的第二份回执（如孤儿会话清理顺手清掉的附件副本）；下一次检查赢了自然收掉。 */
    readonly secondaryNotice: string | null;
    readonly confirm: boolean;
    readonly phase: MaintenancePhase | null;
    /** 段自己给的忙碌（在飞即忙），不再作为 prop 传递。 */
    readonly busy: boolean;
    /** 从未出过读数、没有失败与回执、也不在飞：空态只在这时出现，判据由机器给，各段不各自再算一份。 */
    readonly idle: boolean;
    /** 手动检查（也是失败块的重试）。 */
    scan: () => Promise<void>;
    /** 唯一开门：先清旧失败与旧提示再开确认框。 */
    openPreview: () => void;
    /** 清完必重查；回执句子由 config 拼。 */
    clean: () => Promise<void>;
    /** 只收确认框，不碰提示 / 失败。 */
    cancel: () => void;
}
/** `afterClean` 拼出的这一趟要摆的句子；**缺席的格子表示"不碰"**（重查刚摆上的状态保持原样）。 */
export interface MaintenanceSettlePlan {
    readonly notice?: string | null;
    readonly failure?: string | null;
    readonly secondaryNotice?: string | null;
}
/** `afterClean` 的一次判读、两处用途：机器决定各自什么时候落地。 */
export interface MaintenanceAfterClean<R> {
    /** 必发重查起飞前先摆的读数（清理成功后旧报告不再可信时用）；缺席 = 不动。 */
    readonly preset?: R;
    /** 重查赢了之后摆的句子；缺席 = 不碰。 */
    readonly plan?: MaintenanceSettlePlan;
}
export interface MaintenanceSectionConfig<R, C> {
    /** 手动检查（也是失败块的重试）。交回的已是落地面——通道直接给 `RemoteOutcome`，不会抛。 */
    scan(): Promise<MaintenanceScanOutcome<R>>;
    /** 清理写动作；入参是点击那一刻的报告（清理输入由各段自己点名）。报告没活可干时同步回 `null`：
     *  不发请求、只收确认框——"没活"的判据各段不同。交回落地面、不抛；`C` 是这一段的回执形状。 */
    clean(report: R): Promise<RemoteOutcome<C>> | null;
    /** 清理落地后的**一次**判读：`preset` 交给必发重查前的读数位，`plan` 等重查赢了再摆。`report` 是这一趟
     *  点击那一刻的报告——回执要按请求名单逐条判读，段自己存名单会在两趟交错时判错。本回调必须无副作用
     *  （只算、不 set）：输赢未定时它已经被调用，副作用会落到输家身上。 */
    afterClean(outcome: RemoteOutcome<C>, report: R): MaintenanceAfterClean<R>;
}
export declare function useMaintenanceSection<R, C>(config: MaintenanceSectionConfig<R, C>): MaintenanceSectionView<R>;
