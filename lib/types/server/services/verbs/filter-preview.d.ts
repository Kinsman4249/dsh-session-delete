/**
 * 按条件筛选预览（`POST /filter-preview`）：支持 ID 前缀、标题关键字与来源范围（未归属工作区 / 已归档），
 * 优先走单趟内存缓存（`cachedSessionRows(undefined)`），无缓存旧宿主按候选集回退。
 *
 * 写面只有一处、且是宿主派生数据：标题筛选对冷行先补暖（`coldSnapshot` 折一次并**尽力**回写宿主投影缓存，
 * ADR-0086），本插件不写清册、不写会话本体；前缀 / 来源维度完全不碰这条路。
 */
import type { CoreDeps } from '../../deps.js';
import type { FilterPreviewWire } from '../../../shared/wire.js';
import type { FilterPreviewBodyFields } from '../../../shared/routes.js';
/** 确认框内最多回传的预览样本条数；统计与 `sessionIds` 仍覆盖全量命中。 */
export declare const FILTER_PREVIEW_LIMIT = 100;
export interface FilterPreviewRequest {
    readonly prefixes: readonly string[];
    readonly titleQuery?: string;
    readonly unownedOnly: boolean;
    readonly archivedOnly: boolean;
}
/** 归一并校验筛选条件：四维全空时直接回 400，避免把全量会话一次送入批量预览。 */
export declare function filterBodyOf(fields: FilterPreviewBodyFields): FilterPreviewRequest;
/** 执行一次纯读筛选预览，返回完整待处理 id 列表、聚合读数与前 `FILTER_PREVIEW_LIMIT` 条预览样本。 */
export declare function runFilterPreview(deps: CoreDeps, request: FilterPreviewRequest): Promise<FilterPreviewWire>;
