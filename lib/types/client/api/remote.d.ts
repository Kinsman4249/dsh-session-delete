import { type ApplyOutcome, type ApplyValueByAction, type ArchiveDetailWire, type ArchiveListWire, type AttachmentCleanupWire, type AttachmentOrphanReportWire, type CapabilitiesWire, type FilterPreviewWire, type OrphanReportWire, type ProjectionCacheCleanupWire, type ProjectionCacheOrphanReportWire, type ProjectionWarmWire, type PurgeStatsWire, type ReleasePreviewWire, type RemoteFailure, type RowTitlesWire, type SearchPageWire, type SearchPreviewWire, type SearchScopeWire, type TrashDetailWire, type TrashRowWire, type WriteProgressWire } from '../../shared/wire.js';
import { type ApplyAction, type FilterMoveGuard } from '../../shared/routes.js';
/** 下面这些只读面都是 `shared/wire.ts` 的别名：形状的家只在那边（`ADR-0003`）。 */
export type TrashEntryLike = TrashRowWire;
export type PurgeResultLike = PurgeStatsWire;
/** 回收站单条详情：线上只有日志里读出来的那几件，清册已有字段不过线（组件按 `entryId` 与手上清单配对）；
 *  例外是 `subagents`——孩子不在客户端清单里，只能随详情过线（单级随详情带出）。 */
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
export type RemoteOutcome<T> = {
    ok: true;
    value: T;
} | {
    ok: false;
    failure: RemoteFailure;
};
/** 唯一取数 interface：生产是同源 fetch（{@link createHttpRemote}），测试是内存假件；没有第二条 raw 信封面。 */
export interface SessionDeleteRemote {
    /** 探测专用零成本 GET；`signal` 由探测方给——半开连接不能把 `activate` 吊住。 */
    ping(signal?: AbortSignal): Promise<RemoteOutcome<string>>;
    /** 只读能力探测：启动时与 `/ping` 各问一次；服务端没有这一段（旧版本 404）时调用方按「未知」处理。
     *  `signal` 由探测方给——可选读不能把 `activate` 吊住。 */
    capabilities(signal?: AbortSignal): Promise<RemoteOutcome<CapabilitiesWire>>;
    list(signal?: AbortSignal): Promise<RemoteOutcome<TrashEntryLike[]>>;
    /** 纯读：确认框打开时现测选中组的「将释放」字节；缺席的 id = 测不到（客户端落「无法测量」）。 */
    releasePreview(ids: readonly string[], signal?: AbortSignal): Promise<RemoteOutcome<ReleasePreviewWire>>;
    /** 纯读：扫描无主子会话；不清理（清理是 `apply` 的 `orphan-clean`），读不到是失败，不折成「零条残留」。 */
    scanOrphans(signal?: AbortSignal): Promise<RemoteOutcome<OrphanReportWire>>;
    /** 纯读：`.dsh` 内无引用图片对象的数量、字节与预览清单（引用源读不出是失败，不折成 0）。 */
    scanAttachmentOrphans(signal?: AbortSignal): Promise<RemoteOutcome<AttachmentOrphanReportWire>>;
    /** 聚合写：只删上一条报告那一刻无引用的图片对象，回 `AttachmentCleanupWire`。 */
    cleanAttachmentOrphans(): Promise<RemoteOutcome<AttachmentCleanupWire>>;
    /** 纯读：`session_projcache` 里找不到会话痕迹的记录条数（判据住 `src/server/services/trash/projection-cache.ts`）；读不出是失败。 */
    scanProjectionCacheOrphans(signal?: AbortSignal): Promise<RemoteOutcome<ProjectionCacheOrphanReportWire>>;
    /** 聚合写：现扫一遍，只删这一刻仍找不到会话痕迹的投影缓存记录，回 `ProjectionCacheCleanupWire`。 */
    cleanProjectionCacheOrphans(): Promise<RemoteOutcome<ProjectionCacheCleanupWire>>;
    detail(entryId: string, before?: number, signal?: AbortSignal): Promise<RemoteOutcome<TrashDetailLike>>;
    /** 纯读：归档清单。`{ available: false }` 是成功信封里的显式「语料不可见」，不是失败。 */
    archiveList(signal?: AbortSignal): Promise<RemoteOutcome<ArchiveListLike>>;
    /** 纯读：归档单条详情（subagent 闭包成员也行；寻址红线：只传 id）。 */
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
    applyOutcomes(action: ApplyAction, ids: readonly string[], filterGuard?: FilterMoveGuard): Promise<RemoteOutcome<ApplyOutcome[]>>;
    emptyTrash(): Promise<RemoteOutcome<PurgeResultLike>>;
    /** 纯读：在飞写入的进度快照（`idle` = 没写在飞，是成功值不是失败）。进度是小读，走独立短上限。 */
    progress(signal?: AbortSignal): Promise<RemoteOutcome<WriteProgressWire>>;
}
export type ProgressDeps = Pick<SessionDeleteRemote, 'progress'>;
/** 需要那一段 `/apply` 的组件只要这一段 deps（单条非写调用见 {@link applyOne}，写动作走 `./write-seats.ts` 的七个座位）；
 *  `progress` 随身是因为写身份认领轮询（`./use-write-progress.ts`）跟写动作同一批组件进出，共用一份 deps。 */
export type OneShotDeps = Pick<SessionDeleteRemote, 'applyOutcomes' | 'progress'>;
/** 一次普通请求的时长上限（探针另有更短的 5s 上限，见 {@link PROBE_TIMEOUT_MS}）。 */
export declare const REQUEST_TIMEOUT_MS = 30000;
/** 聚合读 / 批量写 / 清空的上限：工作量随盘上全量数据线性变长，共用 30s 会把「宿主还在干活」误判成超时。 */
export declare const SLOW_REQUEST_TIMEOUT_MS = 120000;
/** 进度是 300ms 轮询的遥测小读：半开连接最多冻结两秒，不能占满普通请求的 30 秒。 */
export declare const PROGRESS_TIMEOUT_MS = 2000;
/** 超时的中文原文：留作诊断线索；上屏走 `failure.channel-timeout`（见 `lib/failure.ts`、ADR-0107）。 */
export declare const REQUEST_TIMEOUT_MESSAGE = "\u53D6\u6570\u901A\u9053\u8D85\u65F6\uFF1A\u5BBF\u4E3B\u6CA1\u6709\u5728\u65F6\u9650\u5185\u56DE\u5E94";
/** 调用方自己中止这一趟（探测的 5s 上限）时的原文：与宿主超时分开，诊断才能指对人。 */
export declare const CALLER_ABORT_MESSAGE = "\u53D6\u6570\u901A\u9053\u6253\u4E0D\u901A\uFF1A\u8BF7\u6C42\u5DF2\u88AB\u8C03\u7528\u65B9\u4E2D\u6B62";
/** 成功信封里的值形状不对时的固定中文原文（判形住 `src/shared/wire.ts` 的 `WIRE_VALUE_GUARDS`）。 */
export declare const CHANNEL_SHAPE_MESSAGE = "\u53D6\u6570\u901A\u9053\u56DE\u7684\u503C\u5F62\u72B6\u4E0D\u5BF9";
/** `createHttpRemote` 的可选覆盖：**生产不传**（按段用两档上限）。存在只为让超时支在测试里真的跑到，不必等 30/120 秒。 */
export interface HttpRemoteOptions {
    readonly timeoutMs?: number;
}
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
/** 可选能力探测：`/capabilities` 成功才交回 `warm`；旧服务端 404 / 任何失败都交回 `undefined`（未知），
 *  不把一次可选读变成激活失败——未知时 UI 保持既有行为，不假装宿主支持或不支持。 */
export declare function probeCapabilities(deps: SessionDeleteRemote): Promise<boolean | undefined>;
/** N=1 的成功支：`value` 必然非空（null 已由 `readSingleReceipt` 折成协议错）；成败只认 `RemoteOutcome.ok`（ADR-0053）。 */
export type OneShotSuccess<A extends ApplyAction> = {
    readonly id: string;
    readonly action: A;
    readonly value: Exclude<ApplyValueByAction[A], null>;
};
/** **N=1 的 `apply`**：按发出去的那个 id 取结果（取「第一条」会把别条成败安在这条头上），
 *  判读只走 {@link readSingleReceipt}；这里只把 verdict 折成同一落地面，不抛。 */
export declare function applyOne<A extends ApplyAction>(deps: OneShotDeps, action: A, id: string): Promise<RemoteOutcome<OneShotSuccess<A>>>;
