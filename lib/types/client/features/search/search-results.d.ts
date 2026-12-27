/**
 * 检索结果视图：标题与会话 id 命中区（零延迟、首页给全）+ 正文命中区（按游标追加）+ 状态行。
 *
 * 三条口径：
 * ① **区不混**：标题 / 会话 id 命中按清册来、一次给全；正文命中来自日志扫描、随页追加。混成一列会让"精准命中"
 *    被后面几十条正文命中压住——用户最先要的往往就是标题或 id 对得上的那条。
 * ② **一区一行是按会话算的**：正文命中在线上是一条消息一处，界面按 `groupId` 收成一行（行上最多两条摘录、
 *    右侧「已加载 N 处」）。行身份是判别式联合：标题行只有标题命中、会话 id 行只有 id 命中、正文行只有正文命中——消费者不拿到
 *    另一种分支，就不会在调用点再写一遍哨兵判断。
 * ③ **"没搜到"与"没搜成"分开**：空态只说"没有找到这个查询"，跳过的会话另起一行说"N 个会话未参与检索"——
 *    读不出的会话不是"没有"，界面不能替它下结论（ADR-0074 决定第 3 条）。
 */
import { type ReactElement } from 'react';
import type { SearchBodyHitWire, SearchPageWire, SearchSessionIdHitWire, SearchTitleHitWire } from '../../../shared/wire.js';
import type { Translate } from '../../lib/copy.js';
import type { SearchController } from './use-search.js';
interface ResultRowBase {
    /** 行的稳定身份：标题、会话 id 与正文区同名会话会同时出现，所以前缀分家（`title:x` / `sessionId:x` / `body:x`）。 */
    readonly key: string;
    readonly groupId: string;
}
/** 标题命中行：一条标题命中，一行一条。 */
export interface TitleResultRow extends ResultRowBase {
    readonly kind: 'title';
    readonly hit: SearchTitleHitWire;
}
/** 会话 id 命中行：一行一条命中会话，命中摘录是 id 本身；`title` 是所在组根的显示名。 */
export interface SessionIdResultRow extends ResultRowBase {
    readonly kind: 'sessionId';
    readonly title: string;
    readonly hit: SearchSessionIdHitWire;
}
/** 正文命中行：同一会话的命中消息收成一行（行上只画前两条摘录）。 */
export interface BodyResultRow extends ResultRowBase {
    readonly kind: 'body';
    /** 会话显示名（面板清单给的）：正文行的标题用它；标题 / 会话 id 行画命中摘录本身。 */
    readonly title: string;
    readonly hits: readonly SearchBodyHitWire[];
    readonly isChild: boolean;
}
/** 结果行：判别式联合，`kind` 决定带的是哪种命中。 */
export type ResultRow = TitleResultRow | SessionIdResultRow | BodyResultRow;
/** 一行上最多画几条摘录：再多就把结果区撑成正文了。 */
export declare const ROW_SNIPPET_LIMIT = 2;
/** 把一页命中收成结果行：标题与会话 id 区按线上序、正文区按 `groupId` 首次出现序聚合。 */
export declare function resultRowsOf(page: Pick<SearchPageWire, 'titleHits' | 'sessionIdHits' | 'bodyHits'>, titleOf: (groupId: string) => string | null): ResultRow[];
export interface SearchResultsProps {
    readonly controller: SearchController;
    /** 收好的结果行：面板的检索接线算一次就交进来，结果组件不再按 `controller.state.page` 重算。 */
    readonly rows: readonly ResultRow[];
    /** 选中行的 key（`title:x` / `sessionId:x` / `body:x`）。 */
    readonly selectedKey: string | null;
    /** 单击 / 勾选一条结果行（窄档会下钻到它的预览或详情）。 */
    readonly onSelect: (row: ResultRow) => void;
    /** 方向键移动选中：**只移高亮**，窄档不下钻。缺省回退到 `onSelect`（原语直渲面）。 */
    readonly onMove?: ((row: ResultRow) => void) | undefined;
    /** 点行内某条摘录：把预览目标换到那一处（组行可能混着父 / 子会话的命中）。 */
    readonly onSelectHit?: ((row: BodyResultRow, hit: SearchBodyHitWire) => void) | undefined;
    /** Enter / 双击：打开这一行的完整详情（正文行定位到命中消息所在会话，标题 / 会话 id 行打开该会话详情）。 */
    readonly onOpenDetail: (row: ResultRow) => void;
    /** `Esc`：清空检索（确认框开着时由顶层浮层先收，事件到不了这里）。 */
    readonly onClearQuery: () => void;
    /** 清册是否可用：可用才能把命中对齐到行、给出动作；不可用时不许把「读不出」折成「没有找到」。 */
    readonly listReady?: boolean;
    readonly t: Translate;
}
export declare function SearchResults({ controller, rows, selectedKey, onSelect, onMove, onSelectHit, onOpenDetail, onClearQuery, listReady, t, }: SearchResultsProps): ReactElement;
/** 普通结果与多选清单共用续页、部分结果提示及失败重试。 */
export declare function SearchPageFooter({ controller, t }: {
    controller: SearchController;
    t: Translate;
}): import("react").JSX.Element | null;
export {};
