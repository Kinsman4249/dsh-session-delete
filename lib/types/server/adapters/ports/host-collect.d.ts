/**
 * 宿主端口的采集与投影助手：一次语料采集、行投影、闭包索引与键集判据。
 * 这些是 adapter 的实现细节，不是端口面；`host-adapter.ts` 只负责把它们绑成 `HostPort`。
 */
import { type HostCtxLike, type ProjectionRead, type SessionHeaderLike, type SessionQueryLike } from './host-mirror.js';
import { type OwnershipNode } from '../../services/domain/closure.js';
import { type IndependentBranch, type SubagentMember } from './host-identity-port.js';
import type { CachedSessionRow, CachedSessionRowsPolicy, CorpusEvent } from './host-corpus-port.js';
/** {@link HostCorpusPort.subagentMembersOf} 的那一次 BFS：这里只负责问宿主，某个根的后代闭包由纯部件的 `closureOf` 在交回的索引上收
 *  （深度不设上限、防环、首见去重都在那一处）；空清单在调用宿主之前就返回。 */
export declare function membersFor(sessionQuery: SessionQueryLike, parentIds: readonly string[]): Promise<Record<string, readonly SubagentMember[]>>;
/** 沿 `parentSession` 查出非依赖分支（排除 `subagent` / `side`，防环去重）；只供预览辨识，不进入写路径闭包。 */
export declare function independentBranchesFor(sessionQuery: SessionQueryLike, parentIds: readonly string[]): Promise<Record<string, readonly IndependentBranch[]>>;
/**
 * 宿主投影的**统一读面**（ADR-0104）：0.3.0 起由 `sessionProjections.getProjectionsFromCache` 读持久记录、`getProjections` 读活体；
 * 0.2.x 由 `sessionProjectionCache.cachedSnapshot` / `cachedPredecessorTitle` 读缓存、`sessionProjections.snapshot` 读活体。
 * 两代都按方法面判、不按 `constructor.name` 判；null 也是缺席的一种（宿主 `ctx.get` 可能回 null）。
 * 返回 `undefined` 的条件是**两代缓存读面都没有**：调用方据此走 `cache-missing` 慢路径，不把「没有缓存」当成「没有记录」。
 */
export declare function projectionReadOf(ctx: HostCtxLike): ProjectionRead | undefined;
/** 宿主会话表的一次取数（`ctx.sessionController.list()` 的两种返回形状都折成数组）。服务没挂 / 形状不对 / 抛错 ⇒ 空表——
 *  **这条不替宿主兜错误**：调用方拿空表的语义都是"少发一条通告"，不是"恢复失败"。 */
export declare function controllerItems(host: HostCtxLike): Promise<readonly unknown[]>;
/** 一条事件的形状判据：折叠要读 `type` 与 `time` 两格，判过就把原对象交出去（信封多余字段留着）。 */
export declare function isCorpusEvent(item: unknown): item is CorpusEvent;
/** 账本里没有那个工作区时 {@link HostPort.attach} / {@link HostPort.detach} 抛的原话开头。**原话与判据同住这里**：调用方不许另抄一份字符串。 */
export declare const WORKSPACE_MISSING_MESSAGE = "workspace not found";
/** 这次失败是不是"账本里没那个工作区"（而不是另有故障）：前者按「未分组」收，后者照旧回滚报 `io`——不给真故障静默改归属的机会。 */
export declare function isWorkspaceMissingError(error: unknown): boolean;
/** 语料采集面的一条：header 与可选的活体 / 持久化字节。 */
interface CollectedSession {
    readonly header: SessionHeaderLike;
    live?: unknown;
    sizeBytes?: number;
}
/** 一次语料采集的落面：`ids` 只筛收集范围；闭包需要全量 header，所以批快照传 `undefined` 再自行投影。 */
type SessionCollection = {
    readonly status: 'corpus-missing';
} | {
    readonly status: 'cache-missing';
} | {
    readonly status: 'ready';
    readonly collected: Map<string, CollectedSession>;
    readonly projection: ProjectionRead;
};
/**
 * `cachedSessionRows` 与 `batchSessionSnapshot` 共用的**一次采集**：优先 `sessionPersistence.list()` + 同步
 * `sessions.list()`，缺任一就回退 `sessionQuery.listSessions()`；此后只读内存投影缓存，零逐条日志重放。
 * `ids` 缺席 = 全量；空清单在服务与缓存判过之后零宿主读。
 */
export declare function collectSessionHeaders(host: HostCtxLike, ids: readonly string[] | undefined, policy: CachedSessionRowsPolicy, 
/** 写路径快照不需要大小：回退路径因此不再为补大小多扫一趟持久化列表。 */
includeSizes?: boolean): Promise<SessionCollection>;
/** 采集面 → 行投影（`cachedSessionRows` 与批快照共用）：逐行投影读只降级该行，不失败整批。 */
export declare function projectCollectedRows(collected: ReadonlyMap<string, CollectedSession>, projection: ProjectionRead): CachedSessionRow[];
/** 全量 header → 请求父的后代闭包：判据与 `subagentMembersOf` 的 BFS 同源（只有 `origin:'subagent' | 'side'` 进组，
 *  父键按 bare 归一，空 id / 空父跳过）；`closureOf` 负责传递闭包、防环与首见去重。 */
export declare function membersFromCollected(collected: ReadonlyMap<string, CollectedSession>, parentIds: readonly string[]): Record<string, readonly SubagentMember[]>;
/** 全量 header → 有效归属判定所需的最小节点列表：与 `projectCollectedRows` / `membersFromCollected` 共用同一份采集结果。 */
export declare function ownershipFromCollected(collected: ReadonlyMap<string, CollectedSession>): OwnershipNode[];
export {};
