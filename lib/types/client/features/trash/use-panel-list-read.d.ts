/** 一次读的归一路面：adapter 把各自信封折成三支；本 hook 只认这三支。 */
export type PanelReadOutcome<R, M> = {
    readonly kind: 'rows';
    readonly rows: readonly R[];
    readonly meta: M;
}
/** 显式缺席（归档档的 `{available:false}` / 语料不可见）。它不是空清单、也不是失败。 */
 | {
    readonly kind: 'absent';
} | {
    readonly kind: 'failure';
    readonly message: string;
};
/** 读数的三态 + 缺席态：两档的渲染侧各自从这一份派生自己的旧形状（见两个 query 包装）。 */
export type PanelListState<R, M> = {
    readonly status: 'loading';
} | {
    readonly status: 'ready';
    readonly rows: readonly R[];
    readonly meta: M;
} | {
    readonly status: 'absent';
} | {
    readonly status: 'failure';
    readonly message: string;
};
export interface PanelListReadSpec<R, M> {
    /** 首帧初值（回收站首帧快照）：挂载只调一次；null = 从 loading 起画。 */
    readonly initial?: () => {
        readonly rows: readonly R[];
        readonly meta: M;
    } | null;
    /** 发一趟读并折成三支。`read` 经 `useLatest` 读取，逐渲染换新引用不会让回调换身份；`signal` 在换读 / 卸挂时中止。 */
    readonly read: (signal: AbortSignal) => Promise<PanelReadOutcome<R, M>>;
    /** 成功落点（回收站写回首帧快照；归档无）。 */
    readonly onSuccess?: (rows: readonly R[], meta: M) => void;
    /** 失败落点（回收站整份丢快照；归档无）。 */
    readonly onFailure?: (message: string) => void;
    /** 同一拍多次 `reload` 共享一个微任务（归档档）；缺省 false = 每次调用各自发一趟。 */
    readonly coalesceMicrotask?: boolean;
}
export interface PanelListRead<R, M> {
    readonly state: PanelListState<R, M>;
    /** 读数已有行、重读还在飞；只给 `aria-busy`，不是第五态。 */
    readonly refreshing: boolean;
    /** 唯一重读入口：挂载、显式重试、写后、失效通告都走这一条；属性声明是因为会被摘下来交给 `useGatedRefresh`。 */
    readonly reload: () => Promise<void>;
    /** 聚合写失败等「读数之外」的失败落面：作废在飞读、跑 `onFailure`、把清单打成 failure。 */
    readonly fail: (message: string) => void;
}
export declare function usePanelListRead<R, M>(spec: PanelListReadSpec<R, M>): PanelListRead<R, M>;
