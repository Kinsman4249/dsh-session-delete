import type { DetailNav } from '../detail/index.js';
import { type ChildOpenOutcome } from './use-panel-tab.js';
export interface PanelChildViewInput<C, R> {
    readonly childView: C | null;
    readonly setChildView: (next: C | null) => void;
    readonly selected: R | null;
    readonly parentTitle: (row: R) => string;
    readonly openChild: (childId: string) => Promise<ChildOpenOutcome>;
    readonly prefetchChild: (childId: string) => void;
    /** 收孩子视图时要作的废：回收站丢分页失败，归档丢孩子账本。 */
    readonly onClose?: (child: C) => void;
    /** 窄档退下钻（回收站清 drilled；归档交选中面 drop）。 */
    readonly backWithoutChild: () => void;
}
export interface PanelChildView {
    /** 收孩子视图并跑本档收尾（分页/账本作废）。属性声明：调用点会把它摘下来转交。 */
    readonly closeChild: () => void;
    readonly back: () => void;
    readonly detailNav: DetailNav;
}
export declare function usePanelChildView<C, R>(input: PanelChildViewInput<C, R>): PanelChildView;
