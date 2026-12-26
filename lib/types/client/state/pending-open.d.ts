export interface PendingOpenInput {
    /** 订阅「清单变了」；返回退订。旧 store 可能没有——那时只有"已经出现"这一支能开。 */
    readonly subscribe?: ((listener: () => void) => () => void) | undefined;
    readonly isReady: () => boolean;
    /** 出现的这一拍还该不该抢焦点（用户可能已经选了别的会话）。 */
    readonly canOpen: () => boolean;
    /** 打开目标；调用方自己收宿主抛错。 */
    readonly open: () => void;
}
export interface PendingOpen {
    /** 取消在等的等待（没有也安全）；后一次 `schedule` 会先取消前一次。 */
    cancel(): void;
    /** 等目标出现再打开；已经在清单里就立即打开。 */
    schedule(input: PendingOpenInput): void;
}
export declare function createPendingOpen(giveUpMs?: number): PendingOpen;
