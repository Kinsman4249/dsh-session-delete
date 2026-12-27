/**
 * 一档的版面：**清单货架 / 详情 / 页脚**。两档共用容器与分栏/下钻分支，视图件只交槽位与布局事实。
 * 版面事实：搜索、工具、清单与页脚同住浅色货架；只有列表在货架内滚动，搜索/工具/页脚不随长清单滚走。
 * 两栏成立时清单可拖定宽、详情吃余下，否则铺满。工具行**不是常驻格**：清单没有行时整条不画
 * （{@link toolbarVisible}），视图交 `null`，本组件连容器一起不渲染。
 */
import { type CSSProperties, type ReactElement, type ReactNode, type RefObject } from 'react';
import type { Translate } from '../../lib/copy.js';
import type { ListDom } from './session-list.js';
import type { ListSelection } from './use-list-selection.js';
import type { ColumnResizeHandleProps } from './use-column-resize.js';
import type { DetailOutline } from '../detail/index.js';
/** 页脚条的唯一版式：住清单货架底部，两档的清空/合计都落在这一条上。 */
export declare const PANEL_FOOTER_STYLE: CSSProperties;
/** 多选态的批量条：比普通页脚高一档、带向上投影与白底，和「移入时共…」区分开。 */
export declare const SELECTION_BAR_STYLE: CSSProperties;
/** 工具行出场判据的三个事实：清单这一帧有没有行、是否在多选态、有没有检索词。 */
export interface ToolbarVisibility {
    /** 清单这一帧有行（`ready` 且非空）——空表 / 读失败 / 语料不可见 / 首读在飞都没有可操作的东西。 */
    readonly hasRows: boolean;
    readonly selectMode: boolean;
    readonly searchQuery: string;
}
/**
 * 工具行的出场判据（两档共用，视图在交槽位前先问一次）：清单**没有行**时整条工具行退场——
 * 检索框、折叠与多选一起，连容器都不画。清单没有行还摆出整行，只会让宽档（此时不分栏）的
 * 检索框按整块面板铺开，而折叠与多选本来也无事可做。
 *
 * 两个例外，各是一条出口：
 * - **多选态**：清单被清空或读失败后「退出多选」仍要能点——退出入口只在工具行里（回收站档页脚此时也已退场）；
 * - **带检索词**：切档保留检索词，检索在填词那一刻已经跑起来；检索框是唯一可见的清空入口
 *   （结果区只有焦点在里面时的 Esc），藏掉它会把「切档 + 新档首读」变成一个没有出口的结果页。
 */
export declare function toolbarVisible({ hasRows, selectMode, searchQuery }: ToolbarVisibility): boolean;
/** 总勾选框只算可见行。若有隐藏勾选，另列取消入口，合计与写入名单保持一致。 */
export declare function SelectionFooterLead<R>({ selection, t }: {
    selection: ListSelection<R>;
    t: Translate;
}): ReactElement;
interface PanelSelectionShortcutsInput<R> {
    readonly selection: ListSelection<R>;
    readonly scope: RefObject<HTMLElement | null>;
    readonly busy: boolean;
    readonly searchQuery: string;
    readonly onSearchQuery: (next: string) => void;
    readonly onRun: () => void;
    readonly onAlt: () => void;
    /** 窄档多选态打开了行内预览详情：Esc 先由下钻层返回清单，不退出多选。 */
    readonly previewOpen: boolean;
}
/**
 * 面板两档共用的多选态快捷键：Esc 分层退出、Ctrl/⌘+A 全选可见、Delete 删除侧动作、Ctrl/⌘+Enter 恢复侧动作。
 * 冒泡顺序是控件 → document 上的面板 → window 上的侧栏浮条，已处理的键由 preventDefault 标记。
 */
export declare function usePanelSelectionShortcuts<R>(input: PanelSelectionShortcutsInput<R>): void;
/** 详情格的槽位：外壳由帧统一画，调用方只交外壳要的四格（档位、滚动容器、目录接线、正文）。 */
export interface PanelTabDetail {
    readonly kind: ListDom['kind'];
    readonly scrollRef: RefObject<HTMLDivElement | null>;
    readonly outline: DetailOutline;
    readonly children: ReactNode;
}
/** 一档视图要的布局事实（几何住面板：断点与列宽拖拽不搬进档里；帧与视图共用）。 */
export interface PanelTabFrameLayout {
    readonly panelWidth: number;
    readonly listHidden: boolean;
    readonly listWidth: number;
    readonly handleProps: ColumnResizeHandleProps;
}
export interface PanelTabFrameProps extends PanelTabFrameLayout {
    /** 两栏成立（宽槽 + 清单有行）。 */
    readonly split: boolean;
    /** 窄档下详情栏在 DOM 里（宽档恒真，本组件按 `split` 先用）。 */
    readonly detailMounted: boolean;
    /** 工具行的 DOM 身份（回收站档 `trash-toolbar`、归档档 `archive-toolbar`）：两档都交给帧这一层带，
     *  档自己的视图件只交内容——再包一层自宽 flex 会按内容宽收缩，把检索框与视图开关压窄。 */
    readonly toolbarAttr?: string;
    /** 工具行内容；`null` = 这一帧不画工具行（{@link toolbarVisible} 判为退场）——容器一并省掉，
     *  不留一条空行。 */
    readonly toolbar: ReactNode | null;
    readonly list: ReactNode;
    readonly detail: PanelTabDetail;
    readonly footer: ReactNode;
    readonly t: Translate;
}
/** 四格版面本体。`split` 时清单定宽 + 把手 + 详情；否则 `detailMounted` 时详情铺满，其余清单铺满。 */
export declare function PanelTabFrame({ split, detailMounted, panelWidth, listHidden, listWidth, handleProps, toolbarAttr, toolbar, list, detail, footer, t, }: PanelTabFrameProps): import("react").JSX.Element;
export {};
