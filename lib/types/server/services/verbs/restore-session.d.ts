import { type TrashEntry } from '../trash/entry.js';
import { type HostIdentityPort } from '../../adapters/ports/host-port.js';
import type { CoreDeps } from '../../deps.js';
import type { ManifestBatch } from '../trash/manifest.js';
/**
 * 恢复：把移入回收站那次按原路退回，并按组走。预检整组（不写盘）：回收站目录与原项目目录必须在，账本缺席不算硬失败（归「未分组」）。
 * 逐个恢复：文件先回来 → 挂账本 →（旧条目）取消归档 → 摘清册行；中途失败由 journal 回滚当前成员，已恢复的兄弟按相反顺序退回。
 * 通告归批量层。
 */
export declare function restoreSession(deps: CoreDeps, manifestBatch?: ManifestBatch): (entryId: string, 
/** 这一组（只读）：批量层由 `batch.ts` 的 `claim` 交出，直调者按 `groups.ts` 的 `groupOf` 自己算。
 *  ghost 父（父行已摘、只剩孩子）的组只有孩子、不含 `entryId`，这里照旧报 `trash-empty`；动词**不收缩**它。 */
group: readonly TrashEntry[]) => Promise<TrashEntry>;
/**
 * 这一次恢复**到底挂不挂账本**：交出能挂的 `workspaceId`，挂不了就 `undefined`。两种缺席是同一件事：空串 = 移入回收站时就没有账目；
 * 非空但账本里已没它 = 宿主的「删除工作区」只删注册、保留目录与日志，那些会话本来就在「未分组」下。
 * 判据**只有这一处**（`memberRestore` 与 `GET /list` 共用），两处各问一遍就会有一天一个说、一个不挂。
 */
export declare function attachableWorkspaceId(host: Pick<HostIdentityPort, 'workspaceExists'>, entry: TrashEntry): Promise<string | undefined>;
/** 这一条记着的工作区**是不是已经没了**（区别于移入回收站时就没有账目的空串）——清单行据此决定说不说那句
 *  「原工作区已不存在，恢复后归入未分组」。由 {@link attachableWorkspaceId} 派生，不另起判据（否则会一个说、一个不挂）。 */
export declare function isWorkspaceMissing(host: Pick<HostIdentityPort, 'workspaceExists'>, entry: TrashEntry): Promise<boolean>;
/** 中断恢复的目录已回 sessions/，用户可能已重新归档或分配工作区。对账只能补挂缺失的归属。 */
export declare function completeInterruptedRestore(host: Pick<HostIdentityPort, 'workspaceExists' | 'attach'>, entry: TrashEntry): Promise<void>;
