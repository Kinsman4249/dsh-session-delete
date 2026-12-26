/** 详情类消费者的合并窗默认值：够把一批写后通告收成一趟读，又短到用户察觉不到。 */
export declare const DEFAULT_REFRESH_COALESCE_MS = 120;
export interface GatedRefreshPolicy {
    /** 挂载时先置脏（清单类：挂载就读）；默认 false（详情类：subject 出现才读）。 */
    readonly initialDirty?: boolean;
    /** 每次 active false→true 都强制 refresh（归档清单的既有语义）；默认 false。 */
    readonly refreshOnActivate?: boolean;
    /** 合并窗（毫秒）：同一窗口内多次失效合并为一次读；0 = 仅微任务合并。默认 0。 */
    readonly coalesceMs?: number;
}
/** 修订号集合：一格一源、**具名**。签名按名字排序拼（声明顺序变了不算一次修订）；
 *  `markConsumed` 与 `revisions` 共用同一个键集（`K` 由入参对象推断，少一格/多一格都是编译错）。 */
export type RevisionMap<K extends string = string> = Readonly<Record<K, number>>;
export interface GatedRefreshHandle<K extends string = string> {
    /** 告知生命周期：调用方已直接发起覆盖这组修订号的重读，避免同拍修订到达 React 后补发第二趟。
     *  `revisions` 必须与 `revisions` 入参**同键同义**（调用方在发起重读那一刻现读，不用渲染拍的值）；
     *  被消费的这一跳不再触发 `onInvalidate`——调用方要保证显式读覆盖了它的职责。 */
    readonly markConsumed: (revisions: RevisionMap<K>) => void;
}
export declare function useGatedRefresh<K extends string>(input: {
    /** 面板/档位是否活动：不活动只置脏不读。 */
    readonly active: boolean;
    /** 读需求（reader 传 `subject !== null`）；默认 true。 */
    readonly demand?: boolean;
    /** 订阅的修订号集合：任一格变化即一次失效。 */
    readonly revisions: RevisionMap<K>;
    /**
     * 便宜、同步、每次修订都跑的现场作废——唯一不过两道门的回调，所以「档位关着也要立刻丢」的现场只能
     * 落这里。整本账本作废不属于这一类（当场丢会让兜底首读绕过合并窗与单飞，归档 reader 放进自己的
     * refresh，ADR-0063 决定第 5 条）。
     */
    readonly onInvalidate?: () => void;
    /** 实际的读；latest-wins 与失败面由它自持。 */
    readonly refresh: () => Promise<void>;
    readonly policy?: GatedRefreshPolicy;
}): GatedRefreshHandle<K>;
