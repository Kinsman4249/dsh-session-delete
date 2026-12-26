/** 一条**待移入回收站的会话**：宿主投影的会话 id + 移入回收站那一刻的显示名（投影的 `displayTitle`）。
 *
 *  这组字段是四个消费者共用的同一个形状：选中集、会话行的单条与批量座位、撤销横幅与已选清单原文。
 *  它由**选中集**拥有（`title` 只用于清单与失败原文，不参与请求），写链向下 import 它——不是写链的实现细节。
 */
export interface PickItem {
    /** 宿主槽位投影的会话 id，原样透给 `/apply`（浏览器半不自己拼 id）。 */
    readonly sessionId: string;
    /** 移入回收站那一刻的显示名。 */
    readonly title: string;
}
export interface SelectionState {
    readonly selecting: boolean;
    readonly picks: readonly PickItem[];
}
/** 最近一次 Shift 范围选择跳过的运行中行数量；seq 递增以便重复跳过相同条数也能重新触发提示。 */
export interface SkippedLiveNotice {
    readonly count: number;
    readonly seq: number;
}
/** 一台批量选中现场：读快照 / 模式与名单的翻转 / 收缩 / 收场。 */
export interface BatchSelectionScene {
    get(): SelectionState;
    picks(): readonly PickItem[];
    isSelecting(): boolean;
    /** 供组件订阅：模式与名单是同一次交互的两半，读它们订同一份快照。 */
    useSelection(): SelectionState;
    /** 窄选择器：单行只订自己是否被选中，避免勾选某一行触发 500 行同时重渲。 */
    useIsPicked(sessionId: string): boolean;
    /** 窄选择器：只订是否在多选模式内，勾选变化不触发重渲。 */
    useIsSelecting(): boolean;
    /** 返回当前范围勾选锚点 id，供 `batch-pick` 计算跨过的运行中行。 */
    anchor(): string | null;
    /** 「⋯ → 多选」按下时进入；传入 seed 时同时勾上该行并设锚点；重复进入无 seed 幂等。 */
    enter(seed?: PickItem): void;
    exit(): void;
    /** 翻转一条：没选过就排队尾，选过就摘掉（列表里永远不会有重复 id）。 */
    toggle(item: PickItem): void;
    /** Shift+点：按 `rows` 序将「锚点→item」整段对齐到锚点当前状态（Gmail 规则：锚点勾着就整段勾上，
     *  取消着就整段取消）；锚点缺失或段内任一端不在 `rows` 里 ⇒ 退化为 `toggle` 并立锚。范围不移锚。 */
    toggleRange(item: PickItem, rows: readonly PickItem[]): void;
    /** 清空名单但**留在多选态**（「取消全选」那颗）；已经空了就不发通告。 */
    clear(): void;
    /** 记一次 Shift 范围勾选跨过的运行中行数；浮条订阅它做短暂提示。 */
    noteSkippedLive(count: number): void;
    /** 供浮条订阅的跳过提示快照。 */
    useSkippedLiveNotice(): SkippedLiveNotice;
    /** 只追加还没选过的条目；原有选中在前、新条目按传入序接在后面。 */
    add(items: readonly PickItem[]): void;
    /** 按本批失败名单收缩选中集；传入 `submittedSessionIds` 时只剔除本批成功项，保留失败项及在飞期间新勾选的会话。 */
    shrinkToFailures(failedSessionIds: readonly string[], submittedSessionIds?: readonly string[]): void;
    reset(): void;
}
export declare function createBatchSelectionScene(): BatchSelectionScene;
export declare function getSelection(): SelectionState;
export declare function getPicks(): readonly PickItem[];
export declare function isSelecting(): boolean;
/** 供组件订阅（生产走 Provider 的那一份；测试无 Provider 回退默认场景）。 */
export declare function useSelection(): SelectionState;
export declare function useIsPicked(sessionId: string): boolean;
export declare function useIsSelecting(): boolean;
export declare function getSelectionAnchor(): string | null;
export declare function enterSelection(seed?: PickItem): void;
export declare function exitSelection(): void;
export declare function togglePick(item: PickItem): void;
export declare function toggleRangePick(item: PickItem, rows: readonly PickItem[]): void;
export declare function clearPicks(): void;
export declare function noteSkippedLive(count: number): void;
export declare function useSkippedLiveNotice(): SkippedLiveNotice;
export declare function addPicks(items: readonly PickItem[]): void;
export declare function shrinkPicksToFailures(failedSessionIds: readonly string[], submittedSessionIds?: readonly string[]): void;
export declare function resetSelection(): void;
