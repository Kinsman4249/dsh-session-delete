import { type MessageExtractor } from '../trash/search-corpus.js';
import type { ScanBodyTask, SearchScanOutcome, SearchScanTask } from '../../adapters/ports/search-port.js';
/**
 * 检索的两道预算闸（数值只在 2026-12 的实测基线上定过，别在第二个地方再写一遍）。
 *
 * `SEARCH_MAX_LOG_BYTES` 是**压缩字节**闸：超过就不解，直接判超限。
 * `SEARCH_MAX_TEXT_CHARS` 是**解压后正文**闸（UTF-16 码元）：压缩比可以很高，字节闸兜不住解压后的量。
 * `verbs/search.ts` 与 `search/scan.ts`（worker 内）必须用同一对值，否则 worker 回落同步会换一套结论。
 */
/** 单条日志的压缩字节上限（32 MiB）。 */
export declare const SEARCH_MAX_LOG_BYTES: number;
/** 单条会话解压后正文的上限（8M UTF-16 码元）。 */
export declare const SEARCH_MAX_TEXT_CHARS = 8000000;
/** 正文命中摘录的开窗宽度（字符）：回收站与归档、worker 与主线程共用这一份。 */
export declare const BODY_SNIPPET: {
    readonly before: 60;
    readonly after: 90;
};
/** 扫描和预览共用的请求。取消位与主线程共享，不要复制。 */
export interface ScanMessage {
    readonly kind: 'scan';
    readonly task: SearchScanTask;
    readonly cancel: Int32Array;
}
/** worker → 主线程：池已就绪（worker 文件求值完成）。 */
export interface ReadyMessage {
    readonly kind: 'ready';
}
/** worker → 主线程：一条会话的结论。`cancelled` 说明取消位置过 1。 */
export interface ResultMessage {
    readonly kind: 'scan-result';
    readonly outcome: SearchScanOutcome;
}
export type FromWorker = ReadyMessage | ResultMessage;
/** 取消位的两个取值；别在边界上写别的数。 */
export declare const CANCEL_RUNNING = 0;
export declare const CANCEL_REQUESTED = 1;
/** 扫描和预览共用一份遍历。取消与超限都不交回半本命中，日志在帧和记录之间、归档在事件之间停。 */
export declare function collectSearch(task: SearchScanTask, extractor: MessageExtractor, shouldStop?: () => boolean): 'ok' | 'cancelled' | 'unreadable' | 'too-large';
export declare function scanBody(task: ScanBodyTask, shouldStop?: () => boolean): SearchScanOutcome;
