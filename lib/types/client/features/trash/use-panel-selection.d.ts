export interface PanelSelection<R> {
    readonly selectedId: string | null;
    /** 选中那一行本身（从**全量行**里找，不从 `ordered` 找：折叠组只收掉清单那一列）。 */
    readonly selected: R | null;
    /** 动作失败原文按行存（键 = 行身份）：切走再回来还在，别行的成败不串台。 */
    readonly actionFailure: Readonly<Record<string, string>>;
    /** 把选中落到这一行并把读路交回 `onPick`；`options.read` 决定要不要真读详情（窄档方向键交 false）。 */
    pick: (row: R, options?: {
        read?: boolean;
    }) => Promise<void>;
    /** 收起选中（窄档返回：详情槽交还给清单）。 */
    drop: () => void;
    /** 一次动作进入时清掉这些行的旧失败。 */
    clearRowFailures: (ids: readonly string[]) => void;
    /** 把这一趟的逐条失败铺回各行。 */
    setRowFailures: (failures: ReadonlyMap<string, string>) => void;
}
export interface PanelSelectionInput<R> {
    /** 当前清单的行；`null` = 这一拍不知道，不算「行没了」。 */
    rows: readonly R[] | null;
    /** 行身份（回收站 = 条目 id，归档 = 会话 id）。允许调用方内联传箭头。 */
    idOf: (row: R) => string;
    /** 屏幕上的可见顺序（只含展开的组）：自动选中第一条走这一份。 */
    ordered: readonly R[];
    /** 这一档要不要自动选中：面板按布局给，这里不认断点。 */
    canAutoSelect: boolean;
    /** 挂载续位的选中 id（首帧快照）；没有就留空。 */
    initialId?: string | null;
    /** 选中落定后要跑的读路。`options.read = false` = 只移选中、不读详情（窄档方向键）。 */
    onPick: (row: R, options: {
        read: boolean;
    }) => void | Promise<void>;
    /** 那一行被清单收走时调用方自己的清场（丢账本、作废在飞读数、收附属导航态）。 */
    onGone?: (id: string) => void;
}
export declare function usePanelSelection<R>({ rows, idOf, ordered, canAutoSelect, initialId, onPick, onGone, }: PanelSelectionInput<R>): PanelSelection<R>;
