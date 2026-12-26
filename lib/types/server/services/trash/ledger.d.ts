/**
 * 清册：**真相读（先对账）与 raw 索引**，外加把清单修回一致的**对账**——三件事同一个家，因为它们共用一套口径。
 *
 * 外部事实源是 `session-trash/` 里的目录；`manifest.list()` 只是 raw 索引。写动作与真相读用 `list()`；
 * `/orphans`、`/detail` 声明为 pure，只许 `raw()`——一次 pure 读顺手对账就等于把写动作带到到达序链之外。
 * `/projection-clean` 虽是 chained 写动作也用 `raw()`：要保住目录不在的幽灵行，先对账会把行摘掉（ADR-0062）。
 * **它不是 `ManifestPort`**：同名 `list()` 的语义已换成真相读，拿它当 raw 端口用会漏对账或递归对账。
 *
 * 对账的五条口径（都不是口味）：
 * ① **每次真相读都对账**：挂载、刷新、别处动过后的自动重读全走这条；pure 读面对账会写行，必须排在到达序链上，所以走 `raw()`。
 *    代价 = 每次真相读多一次目录枚举；**零漂移零写入**。
 * ② **回收站根不在 ⇒ 整套跳过、一个字节都不动**：那不是"回收站空了"，照常对账会把全部行的元数据一次判没。
 * ③ 同进程补记失败的原行优先重试。失去原行时**只按文件重建**：`id` = 目录名、`sessionId`/`cwd` 读日志 header、`projectDir` 由 `cwd` 经 `projectKey` 反推、
 *    `deletedAt` 从目录名时间戳解、`sizeBytes` 现场量。**文件侧没有副本的三件**按缺省落：`workspaceId: ''`、`wasArchived: false`、`title: ''`。
 * ④ **认不出 / 读不出的目录：不动、不列**（各跳过各的）：header 走有界头读，窗口里切不出完整帧同样算认不出；跳过即静默。
 * ⑤ **幂等**：再跑一遍零写入；崩在任何一步，下一次读清单接着把它修完。
 *
 * 与三个写动词的**串行化不在这里**（传输层的事，见 `src/server/routes/dispatch.ts` 的到达序链）：交错跑会互相踩。
 */
import type { FsPort, FsReconcilePort } from '../../adapters/ports/fs-port.js';
import type { TrashEntry } from './entry.js';
import type { ManifestPort } from './manifest.js';
export interface ReconcileRestoreHooks {
    /** 中断恢复的目录已回 sessions/，先补挂缺失的工作区归属，成功后再摘清册行。 */
    readonly recover: (entry: TrashEntry) => Promise<void>;
    /** 补完并摘行成功后的批量在场通告（摘行先于通告，一次批量发完避免逐条扫宿主全表）。 */
    readonly announce?: (sessionIds: readonly string[]) => Promise<void>;
}
export interface ReconcileDeps {
    fs: FsReconcilePort;
    manifest: ManifestPort;
    home: string;
    /** 恢复半途崩溃的补完与摘行后通告钩子。 */
    restore?: ReconcileRestoreHooks;
    /** 对账摘行成功后的离场通知钩子（同进程内供清单码与待批准操作失效）。 */
    onRemoved?: (ids: readonly string[]) => void;
}
export interface TrashLedger extends Pick<ManifestPort, 'add' | 'addMany' | 'remove' | 'removeMany' | 'beginBatch'> {
    /** 真相读：先对账、再交行。`/list`、`/empty` 与写动词都认这一条。 */
    list(): Promise<TrashEntry[]>;
    /** raw 索引快照：**不对账、不写行**。只给声明为 pure 的读面；要知道"此刻真有的一切"用 `list()`。 */
    raw(): Promise<TrashEntry[]>;
    /** 订阅清册行离场事件（恢复、永久删除、清空、批摘与对账摘行在落盘后都会通知）；返回取消订阅函数。 */
    onRemoved?(listener: (ids: readonly string[]) => void): () => void;
}
/** 回收站根下每个条目目录对应的保护面候选会话 id（原始目录段与解码后的 id 都算，去重；认不出的外人目录跳过）。
 *  **目录是外部真相**：手工搬入、崩溃半途或对账认不出的条目还没有清册行，保护面仍要按目录名认这条会话；
 *  历史目录名有歧义时保守多保护一个候选（见 `sessionIdCandidatesOfTrashDirName`）。读不出照抛，由调用方折成自己的失败面。 */
export declare function listTrashDirSessionIds(fs: Pick<FsPort, 'exists' | 'listDirs'>, home: string): Promise<string[]>;
/** 对账并回清单——**返回的就是修好之后的那份**（与 `manifest.list()` 同序：最近删除在前）。 */
export declare function reconcileTrash(deps: ReconcileDeps, retry?: Map<string, TrashEntry>): Promise<TrashEntry[]>;
export declare function createTrashLedger(raw: ManifestPort, fs: FsPort, home: string, restore?: ReconcileRestoreHooks): TrashLedger;
