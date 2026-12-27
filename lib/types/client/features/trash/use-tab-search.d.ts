/**
 * 两档共用的**检索接线**：检索状态机取数、结果行收口、选中/预览状态机、命中跳转、还原点、
 * 「在完整详情中打开」与子会话命中的开孩子链路——两档原先在各自视图里各写一遍（156 行 / 24 段
 * 逐字相同）。差异只交 adapter 回答：本档的行从哪来、组根标题是什么、选中与还原怎么落。
 *
 * 三条承重规矩：
 * ① **还原点只有一个主人**：这一层持有进入检索前的视图态，`persist` 只是跨卸载的持久缝（面板壳）；
 *    状态机不再私存第二份（见 `use-search-view.ts` 的 `SearchRestorePoint`）。
 * ② **结果行只算一次**：`resultRowsOf` 在这里按「检索页 + 本档标题」收好，视图把同一份交给
 *    `SearchResults`，不在结果组件里按 `controller.state.page` 再算一遍。
 * ③ **状态按档各一份**：两个实例互不读写（ADR-0060 决定第 4 条）；查询串仍归面板壳。
 */
import { type RefObject } from 'react';
import type { SearchBodyHitWire, SearchPreviewWire, SearchScopeWire } from '../../../shared/wire.js';
import type { Translate } from '../../lib/copy.js';
import type { DetailJump } from '../detail/index.js';
import { type BodyResultRow, type OpenTarget, type PreviewActions, type ResultRow, type SearchController, type SearchPreviewState } from '../search/index.js';
import type { ChildOpenOutcome, PanelTabDeps } from './use-panel-tab.js';
/** 命中要打开的那条孩子：父行 + 孩子 id（先选中父行，再按 id 打开孩子，不依赖父详情摘要）。 */
export interface TabSearchChild {
    readonly parentId: string;
    readonly childId: string;
    /** 命中位置拿得到时详情就绪后对齐到那一块；`null` = 只开视图不对齐。 */
    readonly time: number | null;
    readonly query: string;
    /** 这次打开对应的查询串；用户把查询改成别的值时，这次打开作废（显式打开 / 清空还原写的是清空后的值）。 */
    readonly expectedQuery: string;
}
/** 每档只回答**本档不同**的那几格；接线本身不认识回收站还是归档。 */
export interface TabSearchFacts<Row, Saved> {
    readonly deps: Pick<PanelTabDeps, 'search' | 'searchPreview'>;
    readonly scope: SearchScopeWire;
    /** 受控查询串（归面板壳）。 */
    readonly query: string;
    readonly onQuery: (next: string) => void;
    /** 多选态：检索结果视图暂时让位给清单；查询仍继续跑，供多选态按命中过滤清单。 */
    readonly selectMode: boolean;
    /** 两栏成立（宽档）：结果行单击走右栏，窄档单击即下钻。 */
    readonly split: boolean;
    /** 右栏在不在眼前：不在时自动选中与方向键不取预览、也不改控制器选中。 */
    readonly previewMounted: boolean;
    /** 写后重跑认的清单身份（每帧新建的对象会让 effect 每帧重跑）；不可用 = null。 */
    readonly listVersion: unknown;
    /** 组根 id → 本档的行；`null` = 这一行不在手上（整条结果丢弃）。 */
    readonly rowOfGroup: (groupId: string) => Row | null;
    /** 组根 id → 显示名（标题 / 会话 id 行 / 预览头）。 */
    readonly titleOfGroup: (groupId: string) => string | null;
    /** 选中本档的一行；`drill` = 窄档下钻。 */
    readonly select: (row: Row, drill: boolean) => void | Promise<void>;
    /** 进入检索前的视图态（本档形状）。 */
    readonly capture: () => Saved;
    /** 还原一份视图态；命中孩子时把要开的那个孩子交回来。 */
    readonly restore: (saved: Saved) => TabSearchChild | null;
    /** 跨卸载的持久缝：面板壳只存，不解释。 */
    readonly persist: {
        readonly read: () => Saved | null;
        readonly write: (next: Saved | null) => void;
    };
    /** 窄档第一次进入检索：先退回清单。 */
    readonly enterNarrow: () => void;
    /** 检索期间暂停跨挂载的选中快照（回收站有，归档没有）。 */
    readonly pauseSnapshot?: (paused: boolean) => void;
    /** 命中要打开的孩子；`null` = 这条命中不开孩子。 */
    readonly childOfTarget: (row: ResultRow, target: OpenTarget | null, query: string) => TabSearchChild | null;
    /** 归档档的孩子行只随父详情摘要过线：打开前要等父详情就绪；回收站可按 id 直接查清册。 */
    readonly childNeedsParentDetail: boolean;
    /** 父详情当前主体的身份；未就绪 = null。 */
    readonly detailSubjectId: string | null;
    readonly detailFailed: boolean;
    readonly canNavigate: boolean;
    /** 当前选中行身份（子会话命中要等父行选中才动）。 */
    readonly selectedId: string | null;
    readonly openChild: (childId: string, signal?: AbortSignal) => Promise<ChildOpenOutcome>;
    readonly t: Translate;
}
/** 两档视图读的那一份现场。 */
export interface TabSearch<Row> {
    readonly controller: SearchController;
    /** 检索态是否活动（查询词非空且不在多选态）。 */
    readonly active: boolean;
    /** 收好的结果行（标题 + 会话 id + 正文，按会话聚合）：视图只透传，不再重算。 */
    readonly rows: readonly ResultRow[];
    readonly selectedKey: string | null;
    readonly selectedRow: ResultRow | null;
    /** 方向键只移动结果区选中（不激活）：窄档清单不因此下钻。 */
    readonly moveRow: (row: ResultRow) => void;
    readonly preview: SearchPreviewState;
    /** 选中结果行对应的组根行（预览动作与右栏判据读它）。 */
    readonly rootRow: Row | null;
    readonly jump: DetailJump | null;
    readonly onJumpDone: () => void;
    /** 子会话命中打不开时的明确提示（不静默停在父详情）。 */
    readonly childNotice: string | null;
    readonly previewActions: (row: BodyResultRow, value: SearchPreviewWire) => PreviewActions;
    readonly onSelectRow: (row: ResultRow) => void;
    readonly onSelectHit: (row: BodyResultRow, hit: SearchBodyHitWire) => void;
    readonly onOpenDetail: (row: ResultRow) => void;
    /** 命中预览的滚动容器（预览与详情正文共用右栏几何，各有一个容器）。 */
    readonly previewScrollRef: RefObject<HTMLDivElement | null>;
}
/** 还原点的跨卸载持久缝：面板壳只持一个 ref，读 / 写两格两档共用这一份实现。 */
export declare function restorePersistOf<Saved>(ref: RefObject<Saved | null>): {
    readonly read: () => Saved | null;
    readonly write: (next: Saved | null) => void;
};
export declare function useTabSearch<Row, Saved>(facts: TabSearchFacts<Row, Saved>): TabSearch<Row>;
