/**
 * 归档档的三个纯视图件（清单列 / 工具行 / 页脚）与 adapter：状态面来自 `useArchiveQuery`，
 * 装配线住 `use-panel-tab.ts`、四格版面住 `panel-tab.tsx`；这里只回答归档档与回收站不同的那几格。
 */
import { type ReactNode, type RefObject } from 'react';
import { type Translate } from '../../lib/copy.js';
import type { ArchiveRowWire } from '../../../shared/wire.js';
import { type ProjectGroup } from '../../ui/trash-view.js';
import { type ListDom } from './session-list.js';
import type { ArchiveDetailLike } from '../../api/remote.js';
import { type ArchiveDetailSubject } from '../detail/index.js';
import type { ArchiveQuery } from './use-archive-query.js';
import type { ListSelection } from './use-list-selection.js';
import { type ArchivePanelController } from './use-archive-panel-controller.js';
import type { TrashNav } from './trash-nav.js';
import type { DelayedPrefetch } from '../../state/use-prefetch.js';
import { type PanelTabFrameLayout } from './panel-tab.js';
import { type PanelTab, type PanelTabAdapter, type PanelTabContext } from './use-panel-tab.js';
import { type SearchInputRef } from '../search/index.js';
import type { PanelTabDeps } from './use-panel-tab.js';
/** 这一档进 DOM 的身份：行身份是会话 id（回收站那边是条目 id）。 */
export declare const ARCHIVE_LIST_DOM: ListDom;
/** 行身份：模块级稳定引用（面板把导航接在这里）。 */
export declare const archiveRowIdOf: (row: ArchiveRowWire) => string;
export interface ArchiveListProps {
    query: ArchiveQuery;
    selection: ListSelection<ArchiveRowWire>;
    groups: readonly ProjectGroup<ArchiveRowWire>[];
    controller: Pick<ArchivePanelController, 'selectRow' | 'unarchive' | 'deleteOne' | 'actionFailure' | 'busy'>;
    /** 多选态行内「预览」：换右栏详情 / 窄档下钻，不改勾选。 */
    previewRow: (row: ArchiveRowWire) => void;
    prefetch: DelayedPrefetch<ArchiveRowWire>;
    listRef: RefObject<HTMLDivElement | null>;
    /** 键盘契约（导航状态住档的装配线，窄档下钻时清单卸载也不丢 Esc 与焦点交还）。 */
    nav: TrashNav;
    /** 当前活动行（选中优先，回落光标）：只在非多选态参与 `aria-selected`。 */
    activeId: string | null;
    onRetry: () => void;
    /** 多选态里按检索命中的清单：检索状态卡的覆盖层（undefined = 走归档清单自己的状态卡）。 */
    noticeOverride?: ReactNode;
    t: Translate;
}
export declare function ArchiveList({ query, selection, groups, controller, previewRow, prefetch, listRef, nav, activeId, onRetry, noticeOverride, t, }: ArchiveListProps): import("react").JSX.Element;
export interface ArchiveFooterProps {
    selection: ListSelection<ArchiveRowWire>;
    readonly busy: boolean;
    readonly moving: boolean;
    readonly onDelete: () => void;
    readonly onUnarchive: () => void;
    /** 归档清单的合计读数（`ready` 才有）；非多选态页脚用它，缺席就不摆假 0。 */
    readonly totalBytes?: number;
    readonly missingSizeCount?: number;
    t: Translate;
}
/** 页脚随档位：多选态 = 三态全选 + 「已选 N / M」+ 解除所选 / 移入回收站所选；
 *  非多选态 = 归档合计（大小缺席条数另标）。按钮和快捷键共用同一份名单与执行动作。 */
export declare function ArchiveFooter({ selection, busy, moving, onDelete, onUnarchive, totalBytes, missingSizeCount, t, }: ArchiveFooterProps): import("react").JSX.Element | null;
/** 归档档 adapter：两档差异里属于归档的那一半。 */
export declare const ARCHIVE_TAB_ADAPTER: PanelTabAdapter<ArchiveQuery, ArchiveRowWire, ArchiveDetailSubject, ArchiveDetailLike, ArchivePanelController>;
export type ArchivePanelTab = PanelTab<ArchiveQuery, ArchiveRowWire, ArchiveDetailSubject, ArchiveDetailLike, ArchivePanelController>;
/** 进入检索前的视图态（归档没有独立 drilled 位：选中即窄档下钻，孩子视图 id 一并存）。 */
export interface ArchiveSearchView {
    readonly row: ArchiveRowWire | null;
    readonly childSessionId: string | null;
}
export interface ArchiveTabViewProps {
    readonly tab: ArchivePanelTab;
    readonly layout: PanelTabFrameLayout;
    readonly deps: PanelTabDeps;
    readonly searchQuery: string;
    readonly onSearchQuery: (next: string) => void;
    readonly searchInputRef: SearchInputRef;
    /** 跨卸载的持久位置（切档往返时视图卸载，值本身住检索接线那一层）。 */
    readonly searchRestoreRef: RefObject<ArchiveSearchView | null>;
    readonly t: Translate;
}
/** 归档档的四格视图：清单列 / 工具行 / 页脚三件住本文件，详情 `ArchiveDetail` 原样转交；
 *  四格容器与分栏/下钻分支由 `PanelTabFrame` 画（与回收站档同一份）。 */
export declare function ArchiveTabView({ tab, layout, deps, searchQuery, onSearchQuery, searchInputRef, searchRestoreRef, t, }: ArchiveTabViewProps): import("react").JSX.Element;
export declare function useArchiveTab(ctx: PanelTabContext): ArchivePanelTab;
