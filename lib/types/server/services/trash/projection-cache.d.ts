import type { TrashEntry } from './entry.js';
import { type ProjectionCacheCleanupWire, type ProjectionCacheOrphanReportWire } from '../../../shared/wire.js';
import type { CoreDeps, RemovalDeps } from '../../deps.js';
/** 当前投影缓存里没有任何会话痕迹的记录 id（原样，供删除用；比较时才归一）。 */
export declare function orphanProjectionCacheIds(deps: CoreDeps, trash: readonly TrashEntry[]): Promise<readonly string[]>;
/** 维护卡的只读报告：只念条数，不算体积（缓存记录不是本插件的字节读数面）。 */
export declare function reportProjectionCacheOrphans(deps: CoreDeps, trash: readonly TrashEntry[]): Promise<ProjectionCacheOrphanReportWire>;
/**
 * 维护卡的聚合清理：用路由交来的 **raw 清册行** + 目录名保护，**不先对账、不改写清册**——`ledger.list()` 会摘掉幽灵行，让报告保护住的缓存反被删掉（ADR-0062）。
 * 删除失败不抛成顶层失败：端口整批抛错时折成 `{ removed: 0, failed: 名单条数 }`。界面清完自动重查。
 */
export declare function cleanProjectionCacheOrphans(deps: RemovalDeps, trash: readonly TrashEntry[]): Promise<ProjectionCacheCleanupWire>;
/**
 * 永久删除的逐会话收尾：**这一条会话删掉了，就删这一条的缓存**。只由 `executeRemoval` 在某个成员的目录/清册行确实处理完之后调用；
 * 不按计划名单批量扫，也不碰这一趟没删成的会话。缓存 key 按 `sessionIdShapes` 覆盖两代写法（只删原写法会漏掉另一代的记录）。
 * 缓存是派生数据：删除失败只留 warning，不把已经完成的会话删除翻成失败；漏掉的记录由维护卡下一次检查兜住。
 */
export declare function dropDeletedSessionCache(deps: Pick<RemovalDeps, 'host'>, sessionId: string): Promise<void>;
/**
 * 批量永久删除已落盘收尾：把一批已确认删除的会话合为**一次** `dropProjectionCache` 调用，
 * 避免每条触发一次 IPC / 域写；键按 `sessionIdShapes` 去重。缓存删除失败只留 warning，不翻删除。
 */
export declare function dropDeletedSessionsCache(deps: Pick<RemovalDeps, 'host'>, sessionIds: readonly string[]): Promise<void>;
