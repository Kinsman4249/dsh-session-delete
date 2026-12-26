/**
 * 读一条回收站条目的日志：目录 → 挑代 → 上限 → 整本读。
 *
 * 这一段顺序有三个消费者（检索扫描、命中预览、详情的孩子名兜底），过去各写一遍——上限常量、挑代规则与
 * 「读不出 / 太大」的归类必须三处同步，改一处就会出现「检索跳过了、预览却说读得出」。读什么、上限多少
 * 由调用方给；**读不出怎么落地**（跳过 / 抛 4xx / 放弃这个名字）留给他们。
 */
import type { FsPort } from '../../adapters/ports/fs-port.js';
import { type TrashEntry } from './entry.js';
/** 三态结果：`unreadable` 与 `too-large` 是两条不同的用户可见事实（一个「坏了」、一个「太大」），不折成一条。 */
export type TrashLogRead = {
    readonly ok: true;
    readonly raw: Buffer;
} | {
    readonly ok: false;
    readonly reason: 'unreadable' | 'too-large';
    readonly cause?: unknown;
};
export interface TrashLogReadDeps {
    readonly fs: Pick<FsPort, 'listFiles' | 'statFile' | 'readFile'>;
}
/**
 * `maxBytes` 是**这次读的**上限（检索有检索预算，详情兜底有整本上限），不是全局常量：
 * 传 `MAX_SESSION_LOG_BYTES` 表示只吃整本读自己的上限。`stat` 先判一次，避免为一份注定放弃的日志付解压。
 */
export declare function readTrashLog(deps: TrashLogReadDeps, entry: Pick<TrashEntry, 'id'>, home: string, maxBytes?: number): Promise<TrashLogRead>;
