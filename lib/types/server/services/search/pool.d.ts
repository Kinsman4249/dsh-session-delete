import { type SearchScanPort } from '../../adapters/ports/search-port.js';
/** 只取池真正用到的那几格；测试注入假 worker 时不必实现整个 `Worker`。 */
export interface WorkerLike {
    on(event: 'message', listener: (message: unknown) => void): unknown;
    on(event: 'error', listener: (error: Error) => void): unknown;
    on(event: 'exit', listener: (code: number) => void): unknown;
    postMessage(value: unknown, transferList?: readonly ArrayBuffer[]): void;
    terminate(): unknown;
    /** 不阻止进程退出；宿主服务在跑时线程仍活着，宿主关停不必等池。 */
    unref?(): void;
}
export interface SearchWorkerPoolOptions {
    readonly workerUrl: URL;
    /** 测试注入；生产缺省用真的 `Worker`。 */
    readonly workerFactory?: (url: URL) => WorkerLike;
    /** abort 置位后等 worker 自己收尾的宽限；超了才 terminate。 */
    readonly terminateGraceMs?: number;
    /** 单任务硬上限：超时 terminate（防单帧炸弹把池拖死）。 */
    readonly taskTimeoutMs?: number;
    /** 池空闲多久后回收线程（回收后退回 lazy 启动）；缺省 60s。 */
    readonly idleTimeoutMs?: number;
}
export declare function createSearchWorkerPool(options: SearchWorkerPoolOptions): SearchScanPort;
