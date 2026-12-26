/**
 * 宿主归档集的**旁路观察**：可选读 `ctx.get('workspaces').list`（`getSnapshot().archivedSessionIds` /
 * `subscribe`），归档集一变就 `invalidateArchive()`（零新增宿主↔Node 面，订阅不轮询）。
 * 可选服务走 `ctx.get`、不进条目 `inject`；服务可能迟到 ⇒ `ctx.inject(['workspaces'], child => …)`
 * 的 scoped 等待；缺席 / 形状不符 / 读面抛错一律安静降级。只在归档集数组内容变化时戳，无关变更不重读。
 */
import type { ClientContextLike } from '../../lib/context.js';
/** 安装观察，返回 disposer；服务缺席/形状不符安静降级，迟到那支走 scoped 等待（见文件头注）。 */
export declare function installArchiveHostWatch(client: ClientContextLike): () => void;
