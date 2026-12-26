/**
 * 维护卡的「补暖投影缓存」（`POST /projection-warm`）：全量语料按序扫 `cold` 行，分块交给补暖引擎，
 * **单请求自带工作预算**（到点停在块边界、带不透明游标返回），续跑由客户端拿游标再发——不挂后台任务。
 *
 * 三条承重口径：
 * - **游标里带「取这份列表时的行数」**：语料顺序不保证稳定，行数对不上就从头来；重复检查暖行是零 I/O，
 *   顺序漂移最坏只是让个别冷行留到下一次。
 * - **暖行不付钱**：只把 `cold` 行喂引擎（`cold` 缺席 = 暖行或探针读错，不是「旧宿主」）。
 * - **`filled` = 折出并把写回交给宿主**（写回 fail-soft，不保证已落盘）；`failed` = 打不开 / 折不出。
 */
import type { CoreDeps } from '../../deps.js';
import { type ProjectionWarmWire } from '../../../shared/wire.js';
/** 单请求的工作预算：留出慢档余量（客户端慢档 120s），也让到达序链的单次占用有上界。 */
export declare const PROJECTION_WARM_BUDGET_MS = 10000;
/** 一块多少行：块越大单次占用越久，而预算只在**块之间**看——一块就是链占用的硬上界。
 *  台架约 6.5ms/条，200 条 ≈ 1.3s，慢盘留一个数量级余量；块再大就把「慢档余量」赌在单行耗时上。 */
export declare const PROJECTION_WARM_CHUNK = 200;
export declare function decodeWarmCursor(cursor: string | undefined): {
    readonly offset: number;
    readonly count: number | null;
};
export declare function runProjectionWarm(deps: CoreDeps, cursor: string | undefined, now: () => number): Promise<ProjectionWarmWire>;
