/**
 * 回收站档：adapter（两档差异的回收站那一半）+ 本档四个视图件（清单行读数 / 详情投影 / 工具行 / 页脚）。
 * 装配线住 `use-panel-tab.ts`，四格版面住 `panel-tab.tsx`；判据与 DOM 身份不变。
 */
import { type RefObject } from 'react';
import { type TrashEntryWire } from '../../../shared/wire.js';
import type { Translate } from '../../lib/copy.js';
import type { TrashDetailLike } from '../../api/remote.js';
import type { TrashEntryLike } from '../../api/remote.js';
import { type TrashQuery } from './use-trash-query.js';
import { type TrashPanelController } from './use-trash-panel-controller.js';
import { type PanelTab, type PanelTabAdapter, type PanelTabContext } from './use-panel-tab.js';
import { type PanelTabFrameLayout } from './panel-tab.js';
import { type SearchInputRef } from '../search/index.js';
import type { PanelTabDeps } from './use-panel-tab.js';
export declare const TRASH_TAB_ADAPTER: PanelTabAdapter<TrashQuery, TrashEntryLike, TrashEntryWire, TrashDetailLike, TrashPanelController>;
export type TrashPanelTab = PanelTab<TrashQuery, TrashEntryLike, TrashEntryWire, TrashDetailLike, TrashPanelController>;
/**
 * 进入检索前的视图态。`childId` 必须一起存：检索前在看孩子视图时，只还原父行会把那层详情丢掉。
 * 值的主人只有 `use-tab-search.ts`；面板壳的 ref 只是跨卸载的持久位置。
 */
export interface TrashSearchView {
    readonly entry: TrashEntryLike | null;
    readonly drilled: boolean;
    readonly childId: string | null;
}
export interface TrashTabViewProps {
    readonly tab: TrashPanelTab;
    readonly layout: PanelTabFrameLayout;
    /** 检索两段要从这里取；面板壳把同一份 deps 交下来（与装配线同源，不另造一份通道）。 */
    readonly deps: PanelTabDeps;
    /** 受控查询串与输入框 ref：两档共用一个检索框，查询归面板壳。 */
    readonly searchQuery: string;
    readonly onSearchQuery: (next: string) => void;
    readonly searchInputRef: SearchInputRef;
    /** 跨卸载的持久位置（切档往返时视图卸载，值本身住检索接线那一层）。 */
    readonly searchRestoreRef: RefObject<TrashSearchView | null>;
    readonly t: Translate;
}
/** 回收站档的四格视图：清单、详情、工具行（折叠 / 多选）、页脚（「不自动过期」+ 清空 / 批量两颗）。 */
export declare function TrashTabView({ tab, layout, deps, searchQuery, onSearchQuery, searchInputRef, searchRestoreRef, t, }: TrashTabViewProps): import("react").JSX.Element;
export declare function useTrashTab(ctx: PanelTabContext): TrashPanelTab;
