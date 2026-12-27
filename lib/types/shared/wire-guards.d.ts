/**
 * 线上值的轻量运行期判形（浏览器半落地前问一次）。键集与段名表逐段对齐；
 * 字段表本身住 `wire-values.ts` / `apply-values.ts`，这里不抄第二遍。
 */
import type { ApplyAction } from './routes.js';
import type { ApplyOutcome, WriteProgressWire } from './wire-envelope.js';
import type { ArchiveDetailWire, ArchiveListWire, AttachmentCleanupWire, AttachmentOrphanReportWire, FilterPreviewWire, OrphanReportWire, ProjectionCacheCleanupWire, ProjectionCacheOrphanReportWire, PurgeStatsWire, PurgeSelectionWire, ReleasePreviewWire, SearchPageWire, SearchPreviewWire, TrashDetailWire, TrashEntryWire, TrashRowWire, CapabilitiesWire, ProjectionWarmWire, RowTitlesWire } from './wire-rows.js';
export type WireValueGuard<T> = (value: unknown) => value is T;
declare function isStringValue(value: unknown): value is string;
declare function isFilterPreviewValue(value: unknown): value is FilterPreviewWire;
/** 附件与请求图片缓存清理读数（`AttachmentCleanupWire`）：字段清单住 `ATTACHMENT_CLEANUP_SCHEMA`。 */
declare function isAttachmentCleanupValue(value: unknown): value is AttachmentCleanupWire;
/** 永久删除 / 清空的聚合回执（`PurgeStatsWire`）：字段清单住 `PURGE_STATS_SCHEMA`。 */
declare function isPurgeStatsValue(value: unknown): value is PurgeStatsWire;
/** 构造面的按动作收窄（`ApplyOutcome` 的辅助判别）：`Extract` 那格是条件类型，泛型装配的字面量
 *  TS 证不过它——收窄统一走这一枚谓词（装配即验），装配处不留窄化断言。信封判形复用
 *  `isApplyOutcomeValue`，形状不在这里抄第二份。 */
export declare function isApplyOutcomeOf<A extends ApplyAction>(value: unknown, action: A): value is Extract<ApplyOutcome, {
    action: A;
}>;
/** 写入进度（`WriteProgressWire`）的判形：遥测快照不走 `/apply` 值那套 schema DSL，
 *  与 `list`/`ping` 同法手写——只校判别键与渲染必读的那几格。 */
export declare function isWriteProgressWire(value: unknown): value is WriteProgressWire;
/** 冷行判据的唯一一处（两半共用）：`cold` 只由 `cachedSessionRows` 派生；缺席 = 暖行（或探针读错），
 *  **不是「旧宿主」**。`ArchiveRowWire` 与宿主行的 `cold` 都走这一枚，调用侧别再写第二份判据。 */
export declare function isColdRow(row: {
    readonly cold?: true | undefined;
}): boolean;
/** `/row-titles` 回包判形：`available:false` 不带行集；就绪态只要那两格（label 可选）。 */
export declare function isRowTitlesValue(value: unknown): value is RowTitlesWire;
/** `/capabilities` 回包判形：`warm` 必填布尔，`purgeSelection` 可选布尔（旧服务端缺席）。 */
export declare function isCapabilitiesValue(value: unknown): value is CapabilitiesWire;
/** `/projection-warm` 回包判形：两个计数都是安全非负整数；游标可缺席；缺席面必带在册原因、不许带计数。 */
export declare function isProjectionWarmValue(value: unknown): value is ProjectionWarmWire;
/** 段名表逐段的 JSON 值判形（`src/client/api/remote.ts` 的成功支只在这里问一次）。 */
export declare const WIRE_VALUE_GUARDS: {
    list: (value: unknown) => value is TrashRowWire[];
    ping: typeof isStringValue;
    capabilities: typeof isCapabilitiesValue;
    detail: (value: unknown) => value is TrashDetailWire;
    entry: (value: unknown) => value is TrashEntryWire;
    apply: (value: unknown) => value is ApplyOutcome[];
    releasePreview: (value: unknown) => value is ReleasePreviewWire;
    purgeSelection: (value: unknown) => value is PurgeSelectionWire;
    empty: typeof isPurgeStatsValue;
    orphans: (value: unknown) => value is OrphanReportWire;
    attachmentOrphans: (value: unknown) => value is AttachmentOrphanReportWire;
    attachmentClean: typeof isAttachmentCleanupValue;
    projectionOrphans: (value: unknown) => value is ProjectionCacheOrphanReportWire;
    projectionClean: (value: unknown) => value is ProjectionCacheCleanupWire;
    archiveList: (value: unknown) => value is ArchiveListWire;
    archiveDetail: (value: unknown) => value is ArchiveDetailWire;
    progress: typeof isWriteProgressWire;
    search: (value: unknown) => value is SearchPageWire;
    archiveSearch: (value: unknown) => value is SearchPageWire;
    searchPreview: (value: unknown) => value is SearchPreviewWire;
    archiveSearchPreview: (value: unknown) => value is SearchPreviewWire;
    filterPreview: typeof isFilterPreviewValue;
    rowTitles: typeof isRowTitlesValue;
    projectionWarm: typeof isProjectionWarmValue;
};
export {};
