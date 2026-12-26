import type { ArchiveRowWire, ArchiveSubagentWire } from '../../../shared/wire.js';
import { type BusyGate } from '../write/index.js';
import type { Translate } from '../../lib/copy.js';
import type { ArchiveDetailLike, SessionDeleteRemote } from '../../api/remote.js';
import { type ArchiveDetailSubject } from '../detail/index.js';
import type { ArchiveQuery } from './use-archive-query.js';
import type { PanelTabController } from './use-panel-tab.js';
/** 归档档离清单的孩子视图：父仍是清单选中那条已归档行，看的却是它的一个子会话。 */
export interface ArchiveChildView {
    readonly parentSessionId: string;
    readonly child: ArchiveSubagentWire;
}
export interface ArchivePanelController extends PanelTabController<ArchiveRowWire, ArchiveDetailSubject, ArchiveDetailLike> {
    /** 当前活动行：选中行优先；没有选中时回落到光标，光标行被收走就落空（不拿旧行冒充）。 */
    readonly activeId: string | null;
    /** 正在看哪个孩子（离清单的详情导航态；null = 看清单选中那条）。单级是设计。 */
    readonly childView: ArchiveChildView | null;
    select: (row: ArchiveRowWire) => Promise<void>;
    selectRow: (row: ArchiveRowWire, options?: {
        drill?: boolean;
    }) => Promise<void>;
    /** 只收选中、不动读路（清空检索还原到「原来没有选中」的清单用）：与 `back()` 不同，它不关心下钻位。 */
    drop: () => void;
    /** 单条/批量解除归档：`/apply` 的 `unarchive`，无确认框（幂等）、无撤销座位。 */
    unarchive: (ids: readonly string[]) => Promise<void>;
    /** 单条/批量移入回收站：即执行，成功发撤销，失败按行落原文。 */
    deleteOne: (row: ArchiveRowWire) => Promise<void>;
    deleteMany: (ids: readonly string[]) => Promise<void>;
}
export declare function useArchivePanelController(input: {
    /** `progress` 不在这里读：slice 按「自己读或向下转发的」收——座位吃 `OneShotDeps`（含认领轮询那一格）。 */
    deps: Pick<SessionDeleteRemote, 'archiveDetail' | 'applyOutcomes' | 'progress'>;
    gate: BusyGate;
    query: ArchiveQuery;
    ordered: readonly ArchiveRowWire[];
    /** 归档档是否在眼前：不活动时详情主体落空（没有读需求，生命周期只订失效不读）。 */
    active: boolean;
    /** 分栏态：`selectRow` 的「drill 或分栏才真正选中」要它。归档档没有独立 `drilled` 位（选中即窄档
     *  下钻），所以布局事实必须进控制器——两台孪生控制器的 `select` 契约因此不同。 */
    split: boolean;
    t: Translate;
}): ArchivePanelController;
