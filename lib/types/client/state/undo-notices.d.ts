/** 批量移入回收站部分失败时的摘要：随撤销横幅同屏展示。 */
export interface UndoPartialFailure {
    readonly count: number;
    readonly reasons: string;
}
/** 一次待撤销的事：单条移入回收站（主语是会话名）或批量移入回收站（主语是条数）；撤销动作按形分派，
 *  两条都走同一个外部恢复座位（`write-seats.ts` 的 `restoreFromUndo`）。 */
export type UndoNotice = {
    /** 每次发布递增：Toast 靠它重挂载，同一段文案连续出现两次也能重新计一次停留。 */
    seq: number;
    /** 撤销失败时把原因顶上来：这时不再有「撤销」动作，只剩原文。 */
    failure?: string;
    /** 这次移走的里有**已归档**会话：撤销后它们回到「归档」（不是回到会话列表），文案追加一句。 */
    archived?: boolean;
} & ({
    kind: 'one';
    /** 回收站条目 id——撤销就是拿它去 `restore`。 */
    entryId: string;
    /** 移入回收站那一刻的会话名（菜单槽投影的 `displayTitle`；取不到时是空串）。 */
    title: string;
} | {
    kind: 'batch';
    /** 撤销名单：只收成功支里非 null 的条目 id（「被同批带走」的成员跟着组走，不单列）。 */
    entryIds: readonly string[];
    /** 横幅那句的条数 = 那一次成功支的条数（含幂等带走的）——与撤销名单是两个数，各说各的。 */
    n: number;
    /** 同一批移入回收站部分失败时的摘要：随撤销横幅同屏展示，不等横幅 6 秒过期后再顶上。 */
    partialFailure?: UndoPartialFailure;
});
/** 发布输入 = 对应 `UndoNotice` 去掉由通知台自己写的三格；字号字段只写在 `UndoNotice` 一处，不再手抄第二份。 */
type UndoInput<K extends UndoNotice['kind']> = Omit<Extract<UndoNotice, {
    kind: K;
}>, 'kind' | 'seq' | 'failure'>;
/** 一条待显示的撤销失败：撤销在飞时横幅被新的移入回收站覆盖或被面板恢复熄灭，失败就失去了落点；
 *  `failNotice` 把原文留在这里，等当前没有横幅时由 `undo-toast.tsx` 顶上——失败不被吞掉。 */
export interface UndoFailureNotice {
    /** 每次发布递增：Toast 靠它重挂载、重新计停留。 */
    seq: number;
    failure: string;
}
/** 一台撤销通知台：发布 / 改写 / 熄灭 / 两份读数。 */
export interface UndoNoticeScene {
    /** 移入回收站成功后发布一条撤销提示（单条）。 */
    publishOne(input: UndoInput<'one'>): void;
    /** 批量移入回收站成功后发布一条撤销提示：覆盖上一条，只报这一次移走的条数（部分失败同屏随行）。 */
    publishBatch(input: UndoInput<'batch'>): void;
    /** 整条横幅不再留。 */
    clear(): void;
    /** 指向这些条目的横幅熄掉（任一命中就清整条；清空回收站按发起时名单调它）。 */
    dismiss(entryIds: readonly string[]): void;
    /** 当前撤销横幅（当场读；渲染侧用 {@link useNotice}）。 */
    read(): UndoNotice | null;
    useNotice(): UndoNotice | null;
    /** 当前没有撤销横幅时要顶上来的那条失败（订阅）。 */
    useFailure(): UndoFailureNotice | null;
    /** 待显示的失败已经上屏：清掉它。 */
    clearFailure(): void;
    /** 这次撤销开始时的那条横幅还在吗——期间被新的移入回收站覆盖、或由面板恢复熄灭时，旧请求不许改写它。 */
    owns(current: UndoNotice): boolean;
    /** 撤销失败：把原因换到同一条横幅上；横幅已经不在了就献给待显示队。 */
    fail(current: UndoNotice, message: string): void;
    /** 裸失败：没有落点横幅的失败（拖放被拒、单条移入失败、批量全失败）直接上屏，清掉旧成功横幅。 */
    publishFailure(message: string): void;
    /** 提醒丢弃设置草稿，已显示的撤销操作保留到期。 */
    notify(message: string): void;
    /** 场景收场：两份现场与 seq 归零。 */
    reset(): void;
}
export declare function createUndoNoticeScene(): UndoNoticeScene;
type UndoSceneLike = {
    readonly undo: UndoNoticeScene;
};
export declare function publishUndoNotice(input: UndoInput<'one'>, scene?: UndoSceneLike): void;
export declare function publishUndoBatchNotice(input: UndoInput<'batch'>, scene?: UndoSceneLike): void;
/** 整条横幅不再留（默认场景）。清空回收站不走这里：它按发起时名单调 `dismissUndoNotice`。 */
export declare function clearUndoNotice(scene?: UndoSceneLike): void;
export declare function dismissUndoNotice(entryIds: readonly string[], scene?: UndoSceneLike): void;
/** 供组件订阅当前横幅（生产走 Provider 的那一份；测试无 Provider 回退默认场景）。 */
export declare function useUndoNotice(): UndoNotice | null;
export declare function useUndoFailure(): UndoFailureNotice | null;
export declare function clearUndoFailure(scene?: UndoSceneLike): void;
/** 提示停留时长。**6 秒** 定死在本行（比 Toast 默认的 3 秒长）——别处只引用本行，不抄这个数。 */
export declare const UNDO_HOLD_MS = 6000;
export declare function ownsNotice(current: UndoNotice, scene?: UndoSceneLike): boolean;
export declare function failNotice(current: UndoNotice, message: string, scene?: UndoSceneLike): void;
/** 裸失败提示（无落点横幅的失败）：拖放被拒、单条移入失败、批量全失败直接上屏。 */
export declare function publishFailureNotice(message: string, scene?: UndoSceneLike): void;
/** 批量失败原文的唯一拼法（按出现序去重，用 ` · ` 拼接；无失败回 `undefined`）。 */
export declare function formatBatchFailureReasons(failures: ReadonlyMap<string, string>): string | undefined;
export {};
