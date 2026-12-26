/**
 * 详情折叠核心：逐记录折叠块 / 分页 / 计数 / label / 提问索引；回收站与归档两档共用。
 */
import type { SessionDetailWire } from '../../../shared/wire.js';
import type { SessionRecord } from '../log/session-log.js';
import { type DetailDeps, type DetailLimits } from './detail-blocks.js';
import type { TrashEntry } from './entry.js';
/**
 * 一条孩子的**自己日志**里的显示名：descriptor label 优先，其次最后一条 `session/title`。只给父详情里没有 catalog 登记、标题又撞名的 fork 孩子用
 * （它们没有 label，清册标题是删除时的快照）；读不出就返回 `undefined`，绝不让父详情失败——看不见那个名字比整条详情打不开轻。
 */
export declare function childDisplayNameOf(deps: DetailDeps, entry: TrashEntry): Promise<string | undefined>;
/**
 * 逐记录折叠详情基座：块 / 分页 / 计数 / label / 提问索引的**唯一实现**——回收站与归档两档共用（`readTrashDetail` 从 raw JSONL 喂它，
 * `readArchiveDetail` 从 `readSession` 的事件流喂它）。策略判据（②③④，见文件头注）全在这一处；`subagent/catalog` 不在这里：
 * 孩子显示名的登记只服务回收站子会话段，归 `readTrashDetail` 的 walk 拦截。
 */
export interface DetailFold {
    /** 喂一条记录（含合成的 `session` 头；顺序 = 日志顺序）。 */
    add(record: SessionRecord): void;
    /** 收尾：分页裁剪、models、label、提问索引（只在构造时 `before` 缺席才带上）。 */
    finish(): SessionDetailWire;
}
/**
 * 折叠核心的工厂。**`before` 在构造时给**：它决定分页窗口的右边界（`PageBuilder.end`），只在收尾才说就晚了——所以 `finish` 不再收参数。
 */
export declare function createDetailFold(limits?: DetailLimits, before?: number): DetailFold;
