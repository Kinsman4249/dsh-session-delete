/** 复制按钮的三档状态：空闲 / 写成功 / 写失败。 */
export type CopyState = 'idle' | 'copied' | 'failed';
/** 两句话由调用方按活跃语言给（本层不碰字典）。 */
export interface CopyFeedback {
    readonly copied: string;
    readonly failed: string;
}
export interface CopyAction {
    readonly state: CopyState;
    /** 活区那一句；空闲时是空串（不留上一次的「已复制」给读屏浏览模式）。 */
    readonly message: string;
    readonly copy: () => void;
}
/**
 * 管一颗复制按钮的写入、反馈与计时；卸载后晚到的写入不再上屏。
 * @param text - 点击时要写进剪贴板的文本。
 * @param feedback - 成功与失败各播报哪一句（按调用方的活跃语言）。
 * @returns 当前状态、活区文案与点击入口。
 */
export declare function useCopyAction(text: string, feedback: CopyFeedback): CopyAction;
