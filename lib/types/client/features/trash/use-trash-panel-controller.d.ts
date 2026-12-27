import { type BusyGate } from '../write/index.js';
import { type SessionDeleteRemote, type TrashDetailLike, type TrashEntryLike } from '../../api/remote.js';
import { type TrashEntryWire } from '../../../shared/wire.js';
import type { PanelTabController } from './use-panel-tab.js';
import { type TrashQuery } from './use-trash-query.js';
/** 待确认的动作：一条、整个回收站、或多选一批（`ids` 已按清单顺序排好）；类型归状态机。 */
export type PendingAction = {
    kind: 'entry';
    entry: TrashEntryLike;
} | {
    kind: 'all';
    ids: readonly string[];
} | {
    kind: 'entries' | 'restore';
    ids: readonly string[];
    selectionCode?: string | undefined;
};
/**
 * 控制器要的面：`query` 取清单、`reload`、清空与附件读数上屏；`ordered` 是屏幕上的顺序。
 * 输入的引用**不需稳定**：reload 回调经 `useLatest` 读最新那一份（判据住 `state/value-store.ts`）。
 */
export interface TrashPanelControllerInput {
    /** `progress` 不在这里读：slice 按「自己读或向下转发的」收——座位吃 `OneShotDeps`（含认领轮询那一格）。 */
    deps: Pick<SessionDeleteRemote, 'detail' | 'entry' | 'applyOutcomes' | 'progress'>;
    gate: BusyGate;
    query: Pick<TrashQuery, 'list' | 'reload' | 'emptyTrash' | 'noteAttachmentCleanup'>;
    ordered: readonly TrashEntryLike[];
    canAutoSelect: boolean;
    /** 宽档（左右两栏）为真：**没有 drill 的选中**也读详情；窄档给 false——方向键只移选中，详情栏并不在眼前。
     *  它只管选中这一条路：焦点停留 ≥150ms 的意图预取仍会热身读一次。 */
    readOnPick?: boolean;
    /** 回收站档是否在眼前：不活动只记失效（修订号），不读清单。 */
    active: boolean;
}
export interface TrashPanelController extends PanelTabController<TrashEntryLike, TrashEntryWire, TrashDetailLike> {
    readonly selectedId: string | null;
    /** 正在看哪个孩子（离清单的详情导航态；null = 看清单选中那条）；单级是设计。 */
    readonly childView: TrashEntryWire | null;
    readonly drilled: boolean;
    readonly pending: PendingAction | null;
    /** 批量确认框要摆的这一批（按勾选顺序；清单里已找不到的 id 滤掉）。 */
    readonly pendingEntries: readonly TrashEntryLike[];
    /** 下面是面板会**摘下来转交**的动作：属性声明而不是方法简写，实现体都不读 `this`——隐式 `this` 会让
     *  `unbound-method` 把转交报成可疑。 */
    select: (entry: TrashEntryLike, options?: {
        drill?: boolean;
    }) => Promise<void>;
    /** 收掉窄档下钻与孩子视图（选中不动）：清空检索还原「原来在清单」时不能只靠 `select`。 */
    clearDrill: () => void;
    /** 只收选中（不动下钻位）：检索前没有选中时还原成清单。 */
    drop: () => void;
    /** 只热身、不改选中：hover / focus 时把详情读进账本与首帧快照。 */
    prefetch: (entry: TrashEntryLike) => void;
    /** 检索期间暂停把选中写进跨挂载快照：检索的临时选中不该在面板重开后冒充「上次看的那条」。 */
    setSnapshotPaused: (paused: boolean) => void;
    /** 构造待确认动作（唯一入口：新增一种确认只改 `PendingAction` 与确认框，不再加一串转调）。 */
    request: (action: PendingAction) => void;
    cancelPending: () => void;
    /** 单条恢复（`/apply` 的 N=1）：成功后丢账本，写完无论成败都重读清单，失败原文落回这一行。 */
    restore: (entry: TrashEntryLike) => Promise<void>;
    /** 确认框上的「确认」：按 `pending.kind` 分派到空清或 `confirmApply`。 */
    confirmPurge: () => Promise<void>;
    /** 一组 id 上的同一个动作：逐条成败落成行上原文/账本失效，整批只重读一次清单。 */
    confirmApply: (action: 'purge' | 'restore', ids: readonly string[]) => Promise<void>;
}
export declare function useTrashPanelController(input: TrashPanelControllerInput): TrashPanelController;
