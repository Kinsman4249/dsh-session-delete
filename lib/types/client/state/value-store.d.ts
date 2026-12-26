export interface ClientStore<T> {
    get(): T;
    set(next: T): void;
    update(next: (current: T) => T): boolean;
    /** 以本次递增的 seq 造新值并通告（值没变也通告）；`make` 回的值**必须把 seq 带上**，订阅方靠它重挂载。 */
    publish(make: (seq: number) => T): void;
    subscribe(listener: () => void): () => void;
    use(): T;
    useSelector<U>(selector: (value: T) => U): U;
    reset(): void;
}
export declare function createStore<T>(initial: T): ClientStore<T>;
/** 懒读快照：`get()` 只在脏了时调用 `read()`，干净时回同一个引用（React snapshot 契约）。 */
export interface LazyStore<T> {
    /** 属性声明：`get` / `subscribe` 会被摘下来直接交给 `useSyncExternalStore`；方法简写会给隐式 `this`，触发 `unbound-method` 误报。 */
    get: () => T;
    invalidate: () => void;
    subscribe: (listener: () => void) => () => void;
}
export declare function createLazyStore<T>(initial: T, read: () => T): LazyStore<T>;
/** 最新票句柄：异步读落地前问 `ticket.current`，旧读不会盖掉新状态；只拥有 compare-and-set，防抖/轮询/焦点策略仍归调用方。
 *  组件里取同一枚句柄用 `useState(createLatestWins)`，不要 `useMemo`：React 允许丢缓存，丢了就是两张各自记数的票台。 */
export interface LatestWinsTicket {
    readonly current: boolean;
}
export interface LatestWins {
    issue(): LatestWinsTicket;
    invalidate(): void;
}
export declare function createLatestWins(): LatestWins;
/** 引用归一：回调只经这份 ref 读最新值，身份恒稳、可进 effect 依赖（layout 阶段写回：既遵守渲染期只读约定，又保证同帧后续 layout effect 与事件处理都能直接读到最新输入）。
 *  别在调用方再手写「useRef + 每渲染写回」（issue #8 第 3 条）。 */
export declare function useLatest<T>(value: T): {
    readonly current: T;
};
