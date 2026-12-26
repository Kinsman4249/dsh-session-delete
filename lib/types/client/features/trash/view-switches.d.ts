/**
 * 两档工具行的**视图开关**（全部折叠 / 展开、多选）与**排序菜单**——唯一实现。
 * 两档各写一份就是「归档档工具行走形」那类漂移的温床；这里只收状态与回调。
 *
 * 图标语义：
 * - 折叠 / 展开：折叠按钮只在「按项目」且未检索时出现；
 * - 多选：非多选态只画叠层勾选框入口；已经进来后只留「退出多选」，折叠入口退场（「全选」移到底栏三态勾选框）。
 * - 排序：触发钮显示当前方式，点开菜单选三种排序之一。
 */
import type { ReactElement } from 'react';
import type { Translate } from '../../lib/copy.js';
import type { ListSortMode } from '../../ui/trash-view.js';
export interface ViewSwitchesProps {
    readonly allCollapsed: boolean;
    readonly selectMode: boolean;
    /** 折叠按钮出场：只在按项目分组且没有检索词时画它。 */
    readonly showCollapse: boolean;
    readonly collapseDisabled: boolean;
    /** 没东西可选时不可进多选；**已经进来的**仍能退出（面板按 `!selectMode` 放行，与既有判据同一条）。 */
    readonly selectDisabled: boolean;
    readonly onToggleAll: () => void;
    readonly onToggleSelect: () => void;
    readonly t: Translate;
}
export declare function ViewSwitches({ allCollapsed, selectMode, showCollapse, collapseDisabled, selectDisabled, onToggleAll, onToggleSelect, t, }: ViewSwitchesProps): ReactElement;
export interface SortSwitchProps {
    readonly mode: ListSortMode;
    readonly onSelect: (mode: ListSortMode) => void;
    readonly t: Translate;
}
/** 清单工具排左侧的排序菜单（两档共用一颗）：触发钮显示当前方式，点开是三选一菜单。 */
export declare function SortSwitch({ mode, onSelect, t }: SortSwitchProps): ReactElement;
