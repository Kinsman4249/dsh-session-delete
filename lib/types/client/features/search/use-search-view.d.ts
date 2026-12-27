import { type SearchPreviewState } from './use-search.js';
import type { SessionDeleteRemote } from '../../api/remote.js';
import type { SearchBodyHitWire, SearchPreviewWire, SearchScopeWire } from '../../../shared/wire.js';
import type { BodyResultRow, ResultRow, SessionIdResultRow, TitleResultRow } from './search-results.js';
/** 「在完整详情中打开」要用的落点：命中会话 + 消息下标（非消息命中为 `null`）+ 命中消息时间（拿不到时间时为 `null`）。 */
export interface OpenTarget {
    readonly rowId: string;
    readonly messageIndex: number | null;
    readonly time: number | null;
}
/** 预览导航的三格：位置 / 相邻是否存在 / 两个动作（由服务端相邻命中下标驱动）。 */
export interface PreviewActions {
    readonly hitIndex: number;
    readonly hitCount: number;
    readonly canPrev: boolean;
    readonly canNext: boolean;
    readonly onPrev: () => void;
    readonly onNext: () => void;
}
export interface SearchViewStateInput<TSelection> {
    /** 结果视图是否露面（查询词非空且不在多选态）：自动选中与预览只在这时跑。 */
    readonly active: boolean;
    /** 检索会话是否开着（查询词非空）：还原点只在进入 / 退出检索时捕获与还原，多选态让结果视图退场不算退出检索。 */
    readonly searching: boolean;
    readonly rows: readonly ResultRow[];
    readonly searchPreview: SessionDeleteRemote['searchPreview'];
    readonly scope: SearchScopeWire;
    /** 产出当前结果页的那次查询串（`resultQuery ?? ''`）。 */
    readonly query: string;
    /** 页版本：首页每次重跑 +1；绑在旧版本上的预览目标不再发请求。 */
    readonly pageVersion: number;
    /** 清单换版的稳定身份（视图传 `listRows` 数组）：变了就重跑检索；每帧新建对象会让 effect 每帧重跑。 */
    readonly listVersion: unknown;
    /** 预览栏是否在眼前（宽档，或窄档已下钻/选中）：不在时自动选中与方向键移动不付整本日志的预览读。 */
    readonly previewMounted?: boolean;
    /** 写动作成功后重跑检索（调用方给；状态机只在清单换版时调它）。 */
    readonly refresh: () => void;
    /**
     * 还原点：**值只有一个主人**（面板的检索接线那一层），本状态机只在 active 翻转时叫它。
     * 原先这里还私存一份 `savedPickRef`，与面板壳的 ref、视图的 capture 回调各存一份，三处都能写。
     */
    readonly restorePoint: SearchRestorePoint<TSelection>;
    /** 自动选中标题 / 会话 id 命中行时，把右栏喂成那条的正常详情。 */
    readonly selectTitleRow: (row: TitleResultRow | SessionIdResultRow) => void;
}
/** 进入检索前的那一层视图态：谁捕获、存哪、怎么还原都归调用方；这里只留三个动作。 */
export interface SearchRestorePoint<TSelection> {
    /** 挂载那一刻已存的点（切档往返：视图卸载但点还在）。 */
    readonly read: () => TSelection | null;
    /** 进入检索：把当前控制器里的选中记成还原点（存 + 持久由调用方做）。 */
    readonly capture: () => void;
    /** 清空检索：还原已存的点并作废它。 */
    readonly restore: () => void;
}
export interface SearchViewState {
    readonly selectedKey: string | null;
    readonly selectedRow: ResultRow | null;
    readonly preview: SearchPreviewState;
    /** 选中一条结果行；给了 `hit` 就预览那一处，否则预览这一行第一条已加载命中。 */
    readonly selectRow: (row: ResultRow, hit?: SearchBodyHitWire) => void;
    /** 方向键只移动结果区选中（不激活）：窄档清单不因此下钻，也不为看不见的右栏读日志。 */
    readonly moveRow: (row: ResultRow) => void;
    /** 预览导航三格：位置用会话级计数，相邻是否存在由 wire 下标给。 */
    readonly previewActions: (row: BodyResultRow, value: SearchPreviewWire) => PreviewActions;
    /** 当前行正在预览的那一处（优先预览目标，否则本行第一条已加载命中）。 */
    readonly openTargetOf: (row: BodyResultRow) => OpenTarget | null;
    /** 「在完整详情中打开」显式跳目标：取消「清空检索还原选中」。 */
    readonly cancelRestore: () => void;
}
export declare function useSearchViewState<TSelection>(input: SearchViewStateInput<TSelection>): SearchViewState;
