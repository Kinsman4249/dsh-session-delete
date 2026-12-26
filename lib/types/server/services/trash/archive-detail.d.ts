/**
 * 归档**单条详情**（`POST /archive-detail`）：正文走 `sessionQuery.readSession` 的整本事件流 + 合成 `session` 头，喂 `DetailFold`
 * （块/分页/计数与回收站详情同一份折叠，`src/server/services/trash/detail-fold.ts`）。三条硬口径（ADR-0060 决定第 2–3 条、ADR-0061）：
 * ① **寻址只认 id**：客户端只传 `sessionId`（与可选 `rootSessionId`），路径字段不过线。目标自己已归档，或 `rootSessionId` 已归档且目标在该根的
 *    依赖子会话（`subagent` / `side`）闭包里 ⇒ 可读；其余 ⇒ `not-found`——否则这就是一条可读任意会话的通用正文通道。路径形字符串只是「不满足闭包条件的 id」。
 * ② **header 合成**：`readSession` 的 `events` **不含** raw JSONL 里那条 `{"type":"session", …}` 头记录——把 `snapshot.session` 的
 *    `cwd` / `createdAt` / `parentSession` 拼成同形的那一条先喂折叠，项目名、创建时间与 fork 子会话的 label 兜底才不丢。
 * ③ **失败折码**：`SESSION_QUERY_SESSION_NOT_FOUND` ⇒ `sessiondelete/not-found`（不折就分不出「这条没了」与「读失败」）；方法缺席 / 读失败 ⇒ `io`。
 *
 * 子会话段是**只读投影**（行读数走 `session-rows.ts` 那一份，只把大小读失败折成逐行缺）；归档仍是**单会话粒度**，这里只展示孩子、不做随父归档/恢复。
 * **仅凭根放行的读不装配这一段**：孩子视图单级、客户端对这种主体也不画它，不为此付第二次闭包 BFS 与逐孩子行读数（ADR-0061 边界）。
 */
import type { CoreDeps } from '../../deps.js';
import type { ArchiveDetailWire } from '../../../shared/wire.js';
import { type DetailLimits } from './detail.js';
export declare function readArchiveDetail(deps: CoreDeps, limits?: DetailLimits): (sessionId: string, before?: number, rootSessionId?: string) => Promise<ArchiveDetailWire>;
