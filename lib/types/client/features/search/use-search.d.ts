import type { SearchPageLike, SearchPreviewLike, SessionDeleteRemote } from '../../api/remote.js';
import type { SearchScopeWire } from '../../../shared/wire.js';
/** 输入到发请求的静默间隔：短到不打断输入节奏，长到不在每个按键上都解一次日志。 */
export declare const SEARCH_DEBOUNCE_MS = 250;
export type SearchState = {
    readonly status: 'idle';
} | {
    readonly status: 'loading';
}
/** `query` 是**产出这一页那次请求**的查询串（不是输入框当前值）：预览按它取数，改词还没落地时不拿新词配旧命中。
 *  `version` 每从首页重跑一次就 +1：页面级身份，供视图作废「绑在上一页命中上的预览目标」。 */
 | {
    readonly status: 'ready';
    readonly page: SearchPageLike;
    readonly paging: boolean;
    /** 续页失败原文（首页失败才整面 failed）：已加载结果保留，重试用同一游标。 */
    readonly pagingFailure: string | null;
    readonly query: string;
    readonly version: number;
} | {
    readonly status: 'failed';
    readonly message: string;
};
export interface SearchController {
    readonly state: SearchState;
    /** 输入框当前值（面板交下来的那一份；改词立刻变）。 */
    readonly query: string;
    /** 产出当前结果页的查询串；没有结果（idle / loading / failed）时是 `null`。 */
    readonly resultQuery: string | null;
    /** 下面两个是**属性声明而不是方法简写**：实现体都不读 `this`，属性形式才允许被摘下来转交
     *  （方法简写会被 `unbound-method` 报成可疑）。 */
    /** 结果列表触底时调用；同一游标不会被并发请求两次。 */
    readonly loadMore: () => void;
    /** 写动作成功后调用：丢掉在飞结果、从首页重跑。 */
    readonly refresh: () => void;
}
export interface UseSearchOptions {
    readonly search: SessionDeleteRemote['search'];
    readonly scope: SearchScopeWire;
    /** 检索是否启用：不启用时不发请求，也不保留旧结果。 */
    readonly active: boolean;
    /** 受控查询串：面板壳持有（两档共用一个检索框）。 */
    readonly query: string;
}
export declare function useSearch({ search, scope, active, query }: UseSearchOptions): SearchController;
export interface SearchPreviewState {
    readonly status: 'idle' | 'loading' | 'ready' | 'failed';
    readonly preview: SearchPreviewLike | null;
    readonly message: string | null;
}
export interface UseSearchPreviewOptions {
    readonly searchPreview: SessionDeleteRemote['searchPreview'];
    readonly scope: SearchScopeWire;
    readonly query: string;
    /** 命中位置：只用它的两个原语当依赖，**不要把对象整个放进 deps**。 */
    readonly target: {
        readonly rowId: string;
        readonly messageIndex: number;
    } | null;
}
/** 预览取数：选中一条正文命中时按 `(rowId, messageIndex)` 取窗口；换选即作废旧请求（latest-wins）。 */
export declare function useSearchPreview({ searchPreview, scope, query, target }: UseSearchPreviewOptions): SearchPreviewState;
