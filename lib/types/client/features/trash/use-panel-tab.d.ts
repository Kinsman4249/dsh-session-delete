/**
 * 「档」这个 module：面板里**一档**的整条装配线——清单读数 → 分组 → 选择面 → 控制器 → 键盘导航 →
 * 意图预取 → 详情帧。装配只写一份，两档差异全由 {@link PanelTabAdapter} 表达；状态仍各一份
 * （两个 `usePanelTab` 实例互不读写，ADR-0060 决定第 4 条）；布局事实由面板算好交进来。
 */
import { type RefObject } from 'react';
import { type BusyGate } from '../write/index.js';
import type { Translate } from '../../lib/copy.js';
import type { SessionDeleteRemote } from '../../api/remote.js';
import { type DetailNav, type DetailFrame, type DetailState, type OutlineDetailLike } from '../detail/index.js';
import { type ListDom } from './session-list.js';
import { type TrashNav } from './trash-nav.js';
import type { ListSortMode, ProjectGroup } from '../../ui/trash-view.js';
import { type DelayedPrefetch } from '../../state/use-prefetch.js';
import { type ListSelection } from './use-list-selection.js';
/** 一档的依赖面：面板的两条读 + 一段 `/apply` + 清空 + 进度读（`progress` 面板自己不读，随座位的
 *  `OneShotDeps` 面向下转发，认领轮询归 `use-write-progress.ts`）；控制器/查询的输入是它的窄切片。 */
export type PanelTabDeps = Pick<SessionDeleteRemote, 'list' | 'purgeSelection' | 'detail' | 'entry' | 'applyOutcomes' | 'emptyTrash' | 'archiveList' | 'archiveDetail' | 'progress' | 'releasePreview' | 'search' | 'searchPreview' | 'rowTitles'>;
/** 清单读数对视图的**共用两格**：行与「重读在飞」。空/缺/失败由各档视图按自己的状态选卡片。 */
export interface PanelTabListView<R> {
    readonly rows: readonly R[] | null;
    readonly refreshing: boolean;
}
/**
 * 「清单怎么读这一档」的那一面：活动行、窄档钻位、选中动作、意图预取、窄档详情挂载与详情帧档位门。
 * 六条判据原先各是一行 adapter 选择器（装配线每档再问一次）；现在档把答案装在自己身上，
 * 装配线只读 `controller.nav`——加一档不再需要复述这六格。
 */
export interface PanelTabNavFace<R> {
    /** 「详情正画着哪一条」的行 id（底色 / `aria-activedescendant` / 键盘落点读它）。 */
    readonly activeId: string | null;
    /** 键盘里的「已下钻」判据。 */
    readonly drilled: boolean;
    /** 键盘的 select 动作（带 `drill` 才下钻）。 */
    readonly select: (row: R, options?: {
        readonly drill?: boolean;
    }) => Promise<void>;
    /** 意图预取：行 → 本档读路。 */
    readonly prefetch: (row: R) => void;
    /** 窄档下详情栏在 DOM 里的条件（宽档恒挂，判据住装配线）。 */
    readonly detailMountedNarrow: boolean;
    /** 详情帧的挂载判据（缺省 = `detailMounted`）：归档档还要看档位是否在眼前。 */
    readonly framePaneMounted?: (facts: {
        readonly split: boolean;
        readonly detailMounted: boolean;
        readonly active: boolean;
    }) => boolean;
}
/** 打开子会话的结果：opened = 已切到孩子视图；missing = 清册里没有；failed = 读清册失败；blocked = 当前导航被锁。 */
export type ChildOpenOutcome = {
    readonly kind: 'opened';
} | {
    readonly kind: 'missing';
} | {
    readonly kind: 'failed';
    readonly message: string;
} | {
    readonly kind: 'blocked';
};
/** 一档控制器的**共有面**：详情主体 + 写闸 + 行失败落点；本档差异不进这里。 */
export interface PanelTabController<R, S, D extends OutlineDetailLike> {
    readonly busy: boolean;
    readonly selected: R | null;
    readonly detail: DetailState<S, D>;
    /** 「保持期拒绝导航/跳转」判据（`use-detail-reader` 的唯一出口）。 */
    readonly canNavigate: boolean;
    readonly loadingOlder: boolean;
    readonly olderFailure: string | null;
    readonly detailNav: DetailNav;
    /** 按 id 打开一个子会话（摘要快路径 / 清册寻址归各档）；孩子视图的槽位与「单级」判据差异住各自控制器。 */
    readonly openChild: (childId: string, signal?: AbortSignal) => Promise<ChildOpenOutcome>;
    /** 回到父详情（详情顶部那颗「返回父会话」）。 */
    readonly closeChild: () => void;
    readonly actionFailure: Readonly<Record<string, string>>;
    readonly back: () => void;
    readonly loadOlder: () => Promise<void>;
    readonly retry: () => void;
    /** 键盘 / 布局读的那一面：adapter 不再逐格转述。 */
    readonly nav: PanelTabNavFace<R>;
}
/** 面板交给一档的宿主事实：依赖、闸、文案、布局宽窄、档位门、Esc 作用域根。 */
export interface PanelTabContext {
    readonly deps: PanelTabDeps;
    readonly gate: BusyGate;
    readonly t: Translate;
    /** 面板盒子够宽（两栏候选；真正的 `split` 还要清单里有行）。 */
    readonly wide: boolean;
    /** 这一档是否在眼前（档位门）：控制器/查询/键盘/Esc 都按它收口。 */
    readonly active: boolean;
    /** 面板根节点：Esc 只归本面板里的清单（`trash-nav.ts` 的作用域判据）。 */
    readonly scope: RefObject<HTMLElement | null>;
}
/** 控制器拿到的上下文：宿主事实 + 已经算好的选择面与分栏事实。 */
export interface PanelTabControllerContext<Q, R> extends PanelTabContext {
    readonly query: Q;
    /** 屏幕上的可见顺序（只含展开的组）：自动选中第一条走这一份。 */
    readonly ordered: readonly R[];
    readonly canAutoSelect: boolean;
    readonly split: boolean;
}
/** 一档的 adapter：两档差异的**唯一落点**；装配线本身不认识任何一档的具体形状。 */
export interface PanelTabAdapter<Q, R, S, D extends OutlineDetailLike, C extends PanelTabController<R, S, D>> {
    /** 这一档进 DOM 的身份（行身份属性；两档本来就不是同一种 id）。 */
    readonly dom: ListDom;
    readonly idOf: (row: R) => string;
    readonly viewOf: (query: Q) => PanelTabListView<R>;
    /** 本档的分组键（回收站带「未分组」、归档不带）。`mode` 由排序状态显式交进来，不设缺省。 */
    readonly groupsOf: (rows: readonly R[], t: Translate, mode: ListSortMode) => readonly ProjectGroup<R>[];
    readonly useQuery: (ctx: PanelTabContext) => Q;
    readonly useController: (ctx: PanelTabControllerContext<Q, R>) => C;
}
/** 一档装配完的整份现场：视图件只读它，不自己接线。 */
export interface PanelTab<Q, R, S, D extends OutlineDetailLike, C extends PanelTabController<R, S, D>> {
    readonly query: Q;
    readonly view: PanelTabListView<R>;
    readonly rows: readonly R[] | null;
    readonly groups: readonly ProjectGroup<R>[];
    readonly selection: ListSelection<R>;
    readonly controller: C;
    readonly nav: TrashNav;
    readonly prefetch: DelayedPrefetch<R>;
    readonly frame: DetailFrame<S, D>;
    readonly listRef: RefObject<HTMLDivElement | null>;
    readonly scrollRef: RefObject<HTMLDivElement | null>;
    /** 盒子够宽且清单有行：两栏成立（空态/读失败不分栏）。 */
    readonly split: boolean;
    /** 窄档下详情栏该不该在 DOM 里（宽档恒真）。 */
    readonly detailMounted: boolean;
    /** 窄档多选态是否正由行内「预览」临时打开详情（Esc / 返回先回清单，不退出多选）。 */
    readonly previewOpen: boolean;
    /** 行内「预览」：宽档读进右栏，窄档下钻详情；不改勾选。 */
    readonly previewRow: (row: R) => void;
    /** 清单的活动行（行底色 / `aria-activedescendant` / 键盘落点读它）。 */
    readonly activeId: string | null;
    /** 清单排序方式：按文件夹分组（默认）/ 按时间倒序 / 按时间正序。两档各一份，切档不丢。 */
    readonly sortMode: ListSortMode;
    readonly setSortMode: (mode: ListSortMode) => void;
    /** Esc 与多选快捷键的作用域根。 */
    readonly scope: RefObject<HTMLElement | null>;
}
export declare function usePanelTab<Q, R, S, D extends OutlineDetailLike, C extends PanelTabController<R, S, D>>(adapter: PanelTabAdapter<Q, R, S, D, C>, ctx: PanelTabContext): PanelTab<Q, R, S, D, C>;
/**
 * 详情**导航面**（`DetailNav`，单级判据）的唯一装配：孩子视图开着就只交「返回父」，
 * 关着就只交「开孩子 / 预取孩子」；父行标题由本档给。
 */
export interface PanelDetailNavInput<R> {
    readonly childViewOpen: boolean;
    readonly selected: R | null;
    /** 返回键的标题：两档口径不同（原文 / 显示名），判据仍住各自视图词汇。 */
    readonly parentTitle: (row: R) => string;
    readonly openChild: (childId: string) => Promise<ChildOpenOutcome>;
    readonly prefetchChild: (childId: string) => void;
    readonly closeChild: () => void;
}
export declare function panelDetailNav<R>(input: PanelDetailNavInput<R>): DetailNav;
/**
 * 「更早一页」的守卫：保持期那一帧画的是上一条的正文，翻页会把它的游标读进新主体——
 * 判据只问 `canNavigate`（`use-detail-reader` 的唯一出口）。
 */
export declare function useGuardedLoadOlder(canNavigate: boolean, loadOlder: () => Promise<void>): () => Promise<void>;
