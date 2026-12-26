/** 任务正常结束也可能返回 undefined，用它表示拦截会让调用方误清勾选或关框。
 *  连点直接返回 blocked，排队会在第一趟结束后再次提交同一动作。 */
export type GateRun<T> = {
    readonly kind: 'blocked';
} | {
    readonly kind: 'ran';
    readonly value: T;
};
export interface BusyGate {
    readonly busy: boolean;
    /** 把一次任务整个包进「这一趟还算忙」；落地与抛错都放回 false。
     *  在飞时不执行（同步判重），立即回 `{ kind: 'blocked' }`；挡回的那一趟什么都没跑，调用方必须按 `kind` 分派——
     *  把它伪装成一枚 `T` 就是拿「没跑」当「跑完且结果是那个值」，界面后果归在飞的那一趟。 */
    around: <T>(task: () => Promise<T>) => Promise<GateRun<T>>;
}
export declare function useBusyGate(): BusyGate;
