import { type HttpRemoteOptions, type RemoteOutcome } from './transport.js';
export { CALLER_ABORT_MESSAGE, CHANNEL_SHAPE_MESSAGE, PROGRESS_TIMEOUT_MS, REQUEST_TIMEOUT_MESSAGE, REQUEST_TIMEOUT_MS, SLOW_REQUEST_TIMEOUT_MS, } from './transport.js';
export type { HttpRemoteOptions, RemoteOutcome, RouteSeg } from './transport.js';
import { type ApplyOutcome, type ArchiveDetailWire, type ArchiveListWire, type AttachmentCleanupWire, type AttachmentOrphanReportWire, type CapabilitiesWire, type FilterPreviewWire, type OrphanReportWire, type ProjectionCacheCleanupWire, type ProjectionCacheOrphanReportWire, type ProjectionWarmWire, type PurgeStatsWire, type PurgeSelectionWire, type ReleasePreviewWire, type RowTitlesWire, type SearchPageWire, type SearchPreviewWire, type SearchScopeWire, type TrashDetailWire, type TrashEntryWire, type TrashRowWire, type WriteProgressWire } from '../../shared/wire.js';
import { type ApplyAction, type FilterMoveGuard } from '../../shared/routes.js';
/** 下面这些只读面都是 `shared/wire.ts` 的别名：形状的家只在那边（`ADR-0003`）。 */
export type TrashEntryLike = TrashRowWire;
export type PurgeResultLike = PurgeStatsWire;
export type ApplyGuard = FilterMoveGuard | {
    readonly selectionCode: string;
};
/** 回收站单条详情：线上只有日志里读出来的那几件，清册已有字段不过线（组件按 `entryId` 与手上清单配对）；
 *  例外是 `subagents`——孩子不在客户端清单里，只能随详情过线（单级随详情带出）；摘要只供展示，
 *  打开摘要外的孩子走 `entry` 按 id 取清册行。 */
export type TrashDetailLike = TrashDetailWire;
export type ArchiveListLike = ArchiveListWire;
/** 归档单条详情：基座 + sessionId，无 `entryId`；子会话段是只读投影，来源与回收站不同。 */
export type ArchiveDetailLike = ArchiveDetailWire;
/** 检索一页：标题命中（首页即给全）+ 正文命中一页 + 续扫游标。 */
export type SearchPageLike = SearchPageWire;
/** 一条正文命中的窗口（前邻 / 命中 / 后邻）与本会话内命中序号。 */
export type SearchPreviewLike = SearchPreviewWire;
export interface FilterPreviewInput {
    readonly idPrefix?: string;
    readonly titleQuery?: string;
    readonly unownedOnly?: boolean;
    readonly archivedOnly?: boolean;
}
/** 信封与失败形状的家在 `shared/wire.js`：浏览器半不补标记位、不抛失败（异常 → 失败面是 Node 半的活）。 */
/** 唯一取数 interface：生产是同源 fetch（{@link createHttpRemote}），测试是内存假件；没有第二条 raw 信封面。 */
export interface SessionDeleteRemote {
    /** 探测专用零成本 GET；`signal` 由探测方给——半开连接不能把 `activate` 吊住。 */
    ping(signal?: AbortSignal): Promise<RemoteOutcome<string>>;
    /** 只读能力探测：启动时与 `/ping` 各问一次；服务端没有这一段（旧版本 404）时调用方按「未知」处理。
     *  `signal` 由探测方给——可选读不能把 `activate` 吊住。 */
    capabilities(signal?: AbortSignal): Promise<RemoteOutcome<CapabilitiesWire>>;
    list(signal?: AbortSignal): Promise<RemoteOutcome<TrashEntryLike[]>>;
    purgeSelection(selectionCode: string, signal?: AbortSignal): Promise<RemoteOutcome<PurgeSelectionWire>>;
    /** 纯读：确认框打开时现测选中组的「将释放」字节；缺席的 id = 测不到（客户端落「无法测量」）。 */
    releasePreview(ids: readonly string[], signal?: AbortSignal): Promise<RemoteOutcome<ReleasePreviewWire>>;
    /** 纯读：扫描无主子会话；不清理（清理是 `apply` 的 `orphan-clean`），读不到是失败，不折成「零条残留」。 */
    scanOrphans(signal?: AbortSignal): Promise<RemoteOutcome<OrphanReportWire>>;
    /** 纯读：`.dsh` 内无引用附件（图片、普通文件及别名）的数量、字节与预览清单，并附请求图片缓存占用（读不出是失败，不折成 0）。 */
    scanAttachmentOrphans(signal?: AbortSignal): Promise<RemoteOutcome<AttachmentOrphanReportWire>>;
    /** 聚合写：按确认范围重扫清理，只有缓存时不扩大到新出现的孤儿附件。 */
    cleanAttachmentOrphans(scope?: 'cache-only' | 'images-files-cache'): Promise<RemoteOutcome<AttachmentCleanupWire>>;
    /** 纯读：`session_projcache` 里找不到会话痕迹的记录条数（判据住 `src/server/services/trash/projection-cache.ts`）；读不出是失败。 */
    scanProjectionCacheOrphans(signal?: AbortSignal): Promise<RemoteOutcome<ProjectionCacheOrphanReportWire>>;
    /** 聚合写：现扫一遍，只删这一刻仍找不到会话痕迹的投影缓存记录，回 `ProjectionCacheCleanupWire`。 */
    cleanProjectionCacheOrphans(): Promise<RemoteOutcome<ProjectionCacheCleanupWire>>;
    /** 纯读：按条目 id 从清册取一行（不读日志）；打开摘要外的原会话 / 子会话时用。 */
    entry(entryId: string, signal?: AbortSignal): Promise<RemoteOutcome<TrashEntryWire>>;
    detail(entryId: string, before?: number, signal?: AbortSignal): Promise<RemoteOutcome<TrashDetailLike>>;
    /** 纯读：归档清单。`{ available: false }` 是成功信封里的显式「语料不可见」，不是失败。 */
    archiveList(signal?: AbortSignal): Promise<RemoteOutcome<ArchiveListLike>>;
    /** 纯读：归档单条详情（依赖子会话闭包成员也行；寻址红线：只传 id）。 */
    archiveDetail(sessionId: string, before?: number, rootSessionId?: string, signal?: AbortSignal): Promise<RemoteOutcome<ArchiveDetailLike>>;
    /** 纯读：按 ID 前缀 / 标题关键字 / 来源范围筛选预览待移入回收站的会话。 */
    filterPreview(input: FilterPreviewInput, signal?: AbortSignal): Promise<RemoteOutcome<FilterPreviewWire>>;
    /** 纯读：按 id 补读窗口里冷行的标题 / label（服务端只为这些行开日志；`available:false` = 旧宿主没这一面）。 */
    rowTitles(ids: readonly string[], signal?: AbortSignal): Promise<RemoteOutcome<RowTitlesWire>>;
    /** 写动作：维护卡的全量补暖，一块一趟；`nextCursor` 缺席即扫完。走慢请求档。 */
    warmProjectionCache(cursor?: string): Promise<RemoteOutcome<ProjectionWarmWire>>;
    /** 纯读：按查询串扫一档语料（`scope` 只用来选段名，见实现处的投影）；`cursor` 缺省是首页，`null` 即扫完。 */
    search(input: {
        readonly scope: SearchScopeWire;
        readonly query: string;
        readonly cursor?: string;
    }, signal?: AbortSignal): Promise<RemoteOutcome<SearchPageLike>>;
    /** 纯读：一条正文命中的窗口；只服务正文命中，标题命中走 `detail`。 */
    searchPreview(input: {
        readonly scope: SearchScopeWire;
        readonly query: string;
        readonly rowId: string;
        readonly messageIndex: number;
    }, signal?: AbortSignal): Promise<RemoteOutcome<SearchPreviewLike>>;
    /** 一组 id 上的同一动作：顶层 `ok:false` 只表示整次调用没办成，单条成败住在 `ApplyOutcome` 里。 */
    applyOutcomes(action: ApplyAction, ids: readonly string[], guard?: ApplyGuard, signal?: AbortSignal): Promise<RemoteOutcome<ApplyOutcome[]>>;
    emptyTrash(): Promise<RemoteOutcome<PurgeResultLike>>;
    /** 纯读：在飞写入的进度快照（`idle` = 没写在飞，是成功值不是失败）。进度是小读，走独立短上限。 */
    progress(signal?: AbortSignal): Promise<RemoteOutcome<WriteProgressWire>>;
}
export type ProgressDeps = Pick<SessionDeleteRemote, 'progress'>;
/** 需要那一段 `/apply` 的组件只要这一段 deps（写动作走 `./write-seats.ts` 的七个座位）；
 *  `progress` 随身是因为写身份认领轮询（`./use-write-progress.ts`）跟写动作同一批组件进出，共用一份 deps。 */
export type OneShotDeps = Pick<SessionDeleteRemote, 'applyOutcomes' | 'progress'>;
/**
 * 唯一生产 adapter：同源 fetch，不拼 host、不认 origin——页面本身从宿主加载，同源是这条通道的全部前提；
 * 路径由 `api-base.ts` 从 `document.baseURI` 目录与 `/api` 前缀拼出（反代到 `/dsh/` 时得到 `/dsh/api/...`）。
 * 鉴权归宿主 `/api` bridge（ADR-0033），凭据是宿主页面访问换来的 cookie，不是插件自己的秘密。
 */
export declare function createHttpRemote(options?: HttpRemoteOptions): SessionDeleteRemote;
/** 探测默认上限：5s。超时信号由 `AbortSignal.timeout` 产生，取数面把它转发给 fetch，`activate` 不会永远吊在一条半开连接上。 */
export declare const PROBE_TIMEOUT_MS = 5000;
/** 探测的可选覆盖：**生产不传**（只用 {@link PROBE_TIMEOUT_MS}）；存在只为让「超时算探测不过」在测试里跑到。 */
export interface ProbeOptions {
    readonly timeoutMs?: number;
}
/**
 * 探测唯一通道：一次 `GET /ping` 回成功信封（`pong`）才注册入口；401/403 与任何失败都不装禁用态。
 * 往返有 5s 上限，超时与网络失败同样是「这一代不可用」，不自动重试（刷新才会再探）；失败在 console 留原因。
 *
 * 上限用 `AbortSignal.timeout`（平台原语，2022 年起 widely available）：这里没有「取消这一趟」的第二
 * 个入口——探测是单发、无人回撤，`clearTimeout` 那一支也就没有必要。调用方 signal 仍由
 * `requestOutcome` 转发（见那里的 relayAbort），两者互不替代。
 */
export declare function probeChannel(deps: SessionDeleteRemote, options?: ProbeOptions): Promise<boolean>;
/** 可选能力探测：`/capabilities` 成功才交回能力摘要；旧服务端 404 / 任何失败都交回 `undefined`（未知），
 *  不把一次可选读变成激活失败。 */
export declare function probeCapabilities(deps: Pick<SessionDeleteRemote, 'capabilities'>): Promise<CapabilitiesWire | undefined>;
