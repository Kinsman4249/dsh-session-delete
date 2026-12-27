/**
 * 段名表与请求体 schema：**通道的声明层**（`ARCHITECTURE.md` §1）。
 *
 * 一张表管三件事：段名（相对 `/api` 前缀的路径）、方法、请求体形状；`body` 那一格指向
 * {@link BODY_SCHEMAS} 的 zod schema，Node 半在分发边界 `safeParse` 成 typed 字段。
 * 浏览器半只投影这张表（不写第二份字面量）。信封、失败码与成功值形状住 `wire.ts`。
 */
import { z } from 'zod';
/** 插件专属前缀（段名相对它命名）。必须带插件名：宿主 exact Fetch 路由重名直接抛错，撞了整棵插件树 boot 失败。 */
export declare const SESSION_DELETE_API_PREFIX = "/dsh-session-delete-api";
/** 唯一的取数基础路径：宿主 `/api` + 插件前缀；全部段名与附件 URL 都从它起。 */
export declare const OFFICIAL_SESSION_DELETE_API_PREFIX = "/api/dsh-session-delete-api";
/** 请求体线上形状：`none` 无字段、`query` 查询串，其余是 JSON 字段组（字段清单见 {@link BODY_SCHEMAS}）。
 *  名单从 {@link ROUTES} 的 `body` 格派生，不另写一份字面量；Node 半按它决定是否预读 JSON。 */
export type RouteBody = (typeof ROUTES)[keyof typeof ROUTES]['body'];
/** 段名表（相对前缀）。每项 `{ path, method, body }`：方法与请求体也是线上形状（ADR-0090），
 *  路由记录与浏览器半都从这里派生，不写第二份字面量。写动作统一走一段 `/apply`；
 *  单条是长度为 1 的批量，仓里不留第二条执行路径。各段语义见下。 */
export declare const ROUTES: {
    readonly list: {
        readonly path: "/list";
        readonly method: "GET";
        readonly body: "none";
    };
    /** 按码核对可勾选的回收站组，清单码不放进 URL。 */
    readonly purgeSelection: {
        readonly path: "/purge-selection";
        readonly method: "POST";
        readonly body: "purgeSelection";
    };
    /** 通道的"在不在"专用：没有入参、没有副作用、没有磁盘读。 */
    readonly ping: {
        readonly path: "/ping";
        readonly method: "GET";
        readonly body: "none";
    };
    /** 只读能力探测（不暴露宿主版本）：启动时与 `/ping` 各问一次，UI 据此隐藏当前宿主永远做不了的动作。 */
    readonly capabilities: {
        readonly path: "/capabilities";
        readonly method: "GET";
        readonly body: "none";
    };
    /** 单条详情（读回收站目录里那条会话自己的日志）。 */
    readonly detail: {
        readonly path: "/detail";
        readonly method: "POST";
        readonly body: "entry";
    };
    /** 纯读：按条目 id 从清册取一行（不读日志）；打开摘要之外的原会话 / 子会话时用。 */
    readonly entry: {
        readonly path: "/entry";
        readonly method: "POST";
        readonly body: "entryRef";
    };
    /** 一组 id 上的同一个动作；批量已选清单的子会话计数也走这里（`action: 'count'`，纯读语义）。 */
    readonly apply: {
        readonly path: "/apply";
        readonly method: "POST";
        readonly body: "apply";
    };
    /** 纯读：确认框打开时现测选中组的「将释放」字节；不改清册、不对账、不进写链（ADR-0094）。 */
    readonly releasePreview: {
        readonly path: "/release-preview";
        readonly method: "POST";
        readonly body: "releasePreview";
    };
    /** 清空回收站。 */
    readonly empty: {
        readonly path: "/empty";
        readonly method: "POST";
        readonly body: "none";
    };
    /** 纯读：扫描回收站之外的无主子会话（父已不在语料/回收站）。 */
    readonly orphans: {
        readonly path: "/orphans";
        readonly method: "GET";
        readonly body: "none";
    };
    /** 附件字节（图片/普通文件）：全仓唯一的二进制响应段，按查询串寻址。 */
    readonly attachment: {
        readonly path: "/attachment";
        readonly method: "GET";
        readonly body: "query";
    };
    /** 纯读：扫全部引用源与附件库（图片、普通文件及别名），报无引用附件的数量、字节与预览清单；另附请求图片缓存占用。 */
    readonly attachmentOrphans: {
        readonly path: "/attachment-orphans";
        readonly method: "GET";
        readonly body: "none";
    };
    /** 聚合清理：删无引用的图片/普通文件（含文件名别名）并失效请求图片缓存，回 `AttachmentCleanupWire`。 */
    readonly attachmentClean: {
        readonly path: "/attachment-clean";
        readonly method: "POST";
        readonly body: "none";
    };
    /** 纯读：宿主 `session_projcache` 里找不到会话痕迹（语料/持久化、清册 raw 行与回收站目录都不认）的记录条数。 */
    readonly projectionOrphans: {
        readonly path: "/projection-orphans";
        readonly method: "GET";
        readonly body: "none";
    };
    /** 聚合清理：按 raw 行 + 目录名现扫（不对账、不改写清册），只删这一刻仍找不到会话痕迹的记录（不信任旧报告）。 */
    readonly projectionClean: {
        readonly path: "/projection-clean";
        readonly method: "POST";
        readonly body: "none";
    };
    /** 纯读：归档清单（registry 归档集 ∩ 语料，服务端一次算好行投影）。 */
    readonly archiveList: {
        readonly path: "/archive-list";
        readonly method: "GET";
        readonly body: "none";
    };
    /** 归档单条详情（POST 表达一个读，判据在 `src/server/routes/route-table.ts` 的 archiveDetail 行）：
     *  目标自己仍在归档集，**或**目标是 `rootSessionId` 那条已归档会话的依赖子会话（subagent / side）闭包成员；
     *  不是通用会话正文通道。 */
    readonly archiveDetail: {
        readonly path: "/archive-detail";
        readonly method: "POST";
        readonly body: "sessionId";
    };
    /** 纯读：在飞写入的进度快照（`idle` = 没写在飞）；写在飞时轮询也要立刻回，不进到达序链。 */
    readonly progress: {
        readonly path: "/progress";
        readonly method: "GET";
        readonly body: "none";
    };
    /** 纯读：**回收站档**按查询串扫一页（标题命中首页给全 + 正文命中一页 + 续扫游标）。不建索引、不缓存、零写入。 */
    readonly search: {
        readonly path: "/search";
        readonly method: "POST";
        readonly body: "search";
    };
    /** 纯读：**归档档**按查询串扫一页；语料是归档集成员（ghost 占一格、读不出记 skipped），读面是宿主
     *  `readSession`，**不碰回收站清册**。 */
    readonly archiveSearch: {
        readonly path: "/archive-search";
        readonly method: "POST";
        readonly body: "search";
    };
    /** 纯读：回收站档一条正文命中的窗口（前邻 / 命中 / 后邻）与本会话命中序号 / 相邻命中下标。 */
    readonly searchPreview: {
        readonly path: "/search-preview";
        readonly method: "POST";
        readonly body: "searchPreview";
    };
    /** 纯读：归档档一条正文命中的窗口；每次重校验归档集成员（ADR-0061 寻址边界）。 */
    readonly archiveSearchPreview: {
        readonly path: "/archive-search-preview";
        readonly method: "POST";
        readonly body: "searchPreview";
    };
    /** 纯读：按会话 ID 前缀 / 标题关键字 / 来源范围筛选预览待移入回收站的会话清单。 */
    readonly filterPreview: {
        readonly path: "/filter-preview";
        readonly method: "POST";
        readonly body: "filterPreview";
    };
    /** 纯读：归档窗口里那几行冷行的标题补读（只为点名的 id 开日志；写回是宿主的 fail-soft，不进到达序链）。 */
    readonly rowTitles: {
        readonly path: "/row-titles";
        readonly method: "POST";
        readonly body: "rowTitles";
    };
    /** 写动作（主数据是宿主派生缓存）：按块补暖冷行，单请求自带工作预算、带游标续跑，必须进到达序链。 */
    readonly projectionWarm: {
        readonly path: "/projection-warm";
        readonly method: "POST";
        readonly body: "projectionWarm";
    };
};
/** 段名 → 那一段的路径；类型闸与运行期键集比对都跟着这张表走。 */
export type RouteName = (typeof ROUTES)[keyof typeof ROUTES]['path'];
export type ApplyAction = 'delete' | 'restore' | 'purge' | 'count' | 'orphan-clean' | 'unarchive';
/** 只声明页面确认过的清理范围，不承担鉴权。旧页面没有这个头，只能看和清图片副本。 */
export declare const ATTACHMENT_SCOPE_HEADER = "x-dsh-session-delete-attachments";
export declare const ATTACHMENT_SCOPE: z.ZodEnum<{
    images: "images";
    "images-files-cache": "images-files-cache";
    "cache-only": "cache-only";
}>;
export type AttachmentScope = z.infer<typeof ATTACHMENT_SCOPE>;
export declare function usesAttachmentScope(path: string, action: unknown): boolean;
/** 请求参数名：浏览器半发、Node 半读，同名同义；附件段是 query 参数。 */
export declare const PARAMS: {
    readonly entryId: "entryId";
    /** `/archive-detail` 的寻址键（红线：路径字段不过线）。 */
    readonly sessionId: "sessionId";
    /** 归档详情的只读根：看未归档子会话时带上已归档父会话的 id；给了也只用于校验闭包归属。 */
    readonly rootSessionId: "rootSessionId";
    /** `/detail` 的分页游标：只取这个块序号之前的块。缺省 = 从尾部取。 */
    readonly before: "before";
    readonly action: "action";
    readonly ids: "ids";
    readonly filterGuard: "filterGuard";
    readonly selectionCode: "selectionCode";
    readonly attachmentId: "id";
    readonly attachmentKind: "kind";
    readonly attachmentName: "name";
    /** 图片引用的媒体类型 / 宽高：只给宿主 `attachments.readImage` 做引用校验，不参与路径拼接。 */
    readonly attachmentMediaType: "mediaType";
    /** 字节数：图片支与文件支都带，先过 `maxAttachmentBytes` 闸再让宿主读。 */
    readonly attachmentBytes: "bytes";
    readonly attachmentWidth: "width";
    readonly attachmentHeight: "height";
    /** 检索的查询串（浏览器半去抖后原样发来；Node 半归一后匹配）。 */
    readonly query: "query";
    /** 正文命中续扫游标：上一页回的 `cursor` 原样带回；缺省 = 首页。 */
    readonly cursor: "cursor";
    /** 命中预览的寻址键：命中所在行（回收站条目 id / 归档 sessionId）。 */
    readonly rowId: "rowId";
    /** 命中预览要取的那条消息在会话抽取序里的下标。 */
    readonly messageIndex: "messageIndex";
    /** 按条件筛选：ID 前缀串（逗号 / 换行分隔，支持末尾 `*`）。 */
    readonly idPrefix: "idPrefix";
    /** 按条件筛选：标题关键字（大小写不敏感子串）。 */
    readonly titleQuery: "titleQuery";
    /** 按条件筛选：仅保留未归属任何工作区的会话。 */
    readonly unownedOnly: "unownedOnly";
    /** 按条件筛选：仅保留已归档会话。 */
    readonly archivedOnly: "archivedOnly";
};
/** 维护移入只允许带走本块所选 id 和已确认的随行成员，工作区会话另须在警告范围内。 */
export declare const FILTER_MOVE_GUARD: z.ZodObject<{
    extraIds: z.ZodArray<z.ZodString>;
    ownedIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type FilterMoveGuard = z.infer<typeof FILTER_MOVE_GUARD>;
/** 清单码只定位一批条目，不是授权。输入允许省略中间的连字符。 */
export declare const SELECTION_CODE: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
export declare const BODY_SCHEMAS: {
    readonly none: null;
    readonly query: null;
    readonly purgeSelection: z.ZodObject<{
        selectionCode: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
    }, z.core.$strip>;
    readonly entry: z.ZodObject<{
        entryId: z.ZodString;
        before: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    readonly entryRef: z.ZodObject<{
        entryId: z.ZodString;
    }, z.core.$strip>;
    readonly apply: z.ZodObject<{
        action: z.ZodEnum<{
            count: "count";
            delete: "delete";
            restore: "restore";
            purge: "purge";
            "orphan-clean": "orphan-clean";
            unarchive: "unarchive";
        }>;
        ids: z.ZodArray<z.ZodString>;
        filterGuard: z.ZodOptional<z.ZodObject<{
            extraIds: z.ZodArray<z.ZodString>;
            ownedIds: z.ZodArray<z.ZodString>;
        }, z.core.$strip>>;
        selectionCode: z.ZodOptional<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>;
    }, z.core.$strip>;
    /** 确认预览：组根 id 列表；去重、映射到可见组与测量住 `src/server/routes/read-models.ts`。 */
    readonly releasePreview: z.ZodObject<{
        ids: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    readonly sessionId: z.ZodObject<{
        sessionId: z.ZodString;
        before: z.ZodOptional<z.ZodNumber>;
        rootSessionId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    /** 检索一页：查询串必填、游标缺省 = 首页；语料由**段名**（`/search` vs `/archive-search`）决定，不在请求体里再带一次范围。 */
    readonly search: z.ZodObject<{
        query: z.ZodString;
        cursor: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    /** 命中预览：寻址键 + 消息下标；语料同样由段名决定。 */
    readonly searchPreview: z.ZodObject<{
        query: z.ZodString;
        rowId: z.ZodString;
        messageIndex: z.ZodNumber;
    }, z.core.$strip>;
    /** 按条件筛选预览：四个可选筛选维度，语义非空校验住 `src/server/services/verbs/filter-preview.ts`。 */
    readonly filterPreview: z.ZodObject<{
        idPrefix: z.ZodOptional<z.ZodString>;
        titleQuery: z.ZodOptional<z.ZodString>;
        unownedOnly: z.ZodOptional<z.ZodBoolean>;
        archivedOnly: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>;
    /** 窗口补读：调用方点名要补的行；上限与去重住 `src/server/routes/read-models.ts`。 */
    readonly rowTitles: z.ZodObject<{
        ids: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    /** 全量补暖：游标缺席 = 从头；形状解码住 `src/server/services/verbs/projection-warm.ts`。 */
    readonly projectionWarm: z.ZodObject<{
        cursor: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
};
/** 检索两段的请求字段（schema 推导的类型面）：语义校验住 `src/server/routes/search.ts`，字段形状只住这里。 */
export type SearchBodyFields = z.infer<typeof BODY_SCHEMAS.search>;
export type SearchPreviewBodyFields = z.infer<typeof BODY_SCHEMAS.searchPreview>;
export type FilterPreviewBodyFields = z.infer<typeof BODY_SCHEMAS.filterPreview>;
