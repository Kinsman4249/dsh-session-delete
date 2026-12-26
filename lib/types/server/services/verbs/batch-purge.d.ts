import type { RemovalDeps } from '../../deps.js';
import { type TrashEntry } from '../trash/entry.js';
import { type TrashScope } from './permanent-removal.js';
import { type OrphanGroup } from './orphan-subagents.js';
import { type StatsOutcome } from './batch-shared.js';
import type { ApplyOutcome } from '../../../shared/wire.js';
export declare function applyPurge(deps: RemovalDeps, ids: readonly string[]): Promise<ApplyOutcome[]>;
/** `applyPurge` 的批驱动核：`rows` 是整批只读一次的清册快照，`scope` 持同批收缩视图（多条共用一个作用域的
 *  用例也走它——作用域的 carried/收缩语义就是在这份视图上长出来的）。执行形态四步（ADR-0070）：
 *  预裁决（`claimAll`，absent 裁决即落定、carried 挂起）→ 逐组计划 → 一次批一扫 → 波次 1 有界并发
 *  （组内串行不动）→ 第二波串行补跑（实况为准）→ 批尾附件尾 → 合成 per-id 回执。 */
export declare function runPurgeBatch(deps: RemovalDeps, scope: TrashScope, rows: readonly TrashEntry[], wanted: readonly string[]): Promise<StatsOutcome[]>;
/**
 * 清一批无主子会话（父已被彻底删掉、孩子还留在 `sessions/` 里的那些）。id 是**根会话 id**；`not-found` 说的是
 * "这句话已经过期了"（父又回了回收站、组已被上一个请求带走），不是用户打错 id；根 id 两边都去 `session-` 前缀再比。
 *
 * **写动作，排在到达序链上**，而且**先对账再扫**：交给 `loadOrphanGroups` 的必须是 `ledger.list()` 对账后的行——
 * 刚被手工搬进 `session-trash/` 的目录此刻可能还没有行，拿 raw 索引扫就会把"父还在回收站里等着"的一组当成孤儿**直接删盘**。
 *
 * 批驱动与 purge 同构（一次批一扫）：逐组计划 → 一次扫描 → 逐组执行 → 批尾 → 合成 per-id 回执；无主子会话与清册
 * 收缩无关，不经过清册作用域。组内没有回收站这一层可退：live 准入在任何写之前（整组拒绝、零副作用）；删到一半
 * 失败不回滚，`details` 带 `{ removed, freedBytes }` 作部分回执，不伪装成"整组清完了"。
 */
export declare function applyOrphanClean(deps: RemovalDeps, ids: readonly string[]): Promise<ApplyOutcome[]>;
/** `applyOrphanClean` 的批驱动核：`groups` 是扫描交回的组（按根 id 归堆），与 purge 的批驱动同构——
 *  按 `bareSessionId` 对同批异形同根（`abc` 与 `session-abc`）做输入序预裁决：首个进波次 1 有界并发（组判据是
 *  计划会碰的目录与归档解锁会话），同根后来者挂第二波（载体成功回幂等 `{0,0}`，载体失败则重新计划补跑）。 */
export declare function runOrphanBatch(deps: RemovalDeps, groups: readonly OrphanGroup[], wanted: readonly string[]): Promise<StatsOutcome[]>;
/**
 * `POST /apply` 的落点：进度记录的 begin/finish 包在**最外层**——一趟写一个 running 记录，成败都收尾
 * （失败面另有信封，进度不是第二本账）。`count` 是纯读、不出进度，直通不 begin；其余五个写动作
 * `total` = 去重后的请求 ids 数（各写动词也按去重后的名单执行，重复 id 不会让 k/N 追不上总数），条目级 tick
 * 归各自的 per-id 收口（delete / restore / purge / orphan-clean 走波次驱动的收口槽，unarchive 走
 * {@link forEachId}——每完成一条、含失败条 `advance()` 一次）。
 */
