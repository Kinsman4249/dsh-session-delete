export interface DelayedPrefetch<T> {
    /** 开始计时；已有计时先取消（连续划过只认最后一次）。 */
    schedule: (value: T) => void;
    /** 取消未落地的计时；已经跑过的不受影响。 */
    cancel: () => void;
}
export declare function useDelayedPrefetch<T>(run: (value: T) => void): DelayedPrefetch<T>;
/** 悬停/聚焦的四个指针事件：两处调用点（清单行、子会话行）共用这一份，不各抄一遍。 */
export declare function intentPrefetchHandlers<T>(prefetch: DelayedPrefetch<T>, value: T): {
    onPointerEnter: () => void;
    onPointerLeave: () => void;
    onFocus: () => void;
    onBlur: () => void;
};
