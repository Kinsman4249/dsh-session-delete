import type { FsPort } from '../../adapters/ports/fs-port.js';
/** 一行 JSONL 的最小面：`type` / `time` 之外都留在 `data`（或记录根）上，由调用方按 `type` 自己判。 */
export interface SessionRecord {
    type?: string;
    time?: number;
    /** `session` 那一行把这三个成员挂在**记录根**上（不是 `data` 里），所以这里镜像出来。 */
    id?: string;
    createdAt?: number;
    cwd?: string;
    /** `session` 头里的父会话（fork / subagent 子会话才有）；显示名兜底用它认「这是一条子会话」。 */
    parentSession?: string;
    data?: unknown;
}
export interface SessionLogStats {
    frames: number;
    records: number;
    /** 解不开 JSON 的行数（多半就是被切的那半行）。 */
    unparsedLines: number;
    /** 整条日志最后一个换行之后的字节数。尾巴缺换行的**完整**记录仍会喂给回调（详情读得到），
     *  但这格有数就会让 `trash/attachment-scan.ts` 的引用扫描判整本损坏、整目录跳过（fail closed，附件红线）。
     *  宿主写盘的行尾约定确认之前不放松这条：约定若是每条记录都带尾换行，这格只在真截断时有数，
     *  完整末行的双口径不会出现。行为由 `tests/server/services/log/session-log.test.ts` 的「完整末行无尾换行」用例钉住。 */
    truncatedTailBytes: number;
}
/**
 * 单条会话日志**整本读取**的显式上限（256 MiB）：`readFile` 没有宿主上限，坏文件 / 巨型工具输出能撑到任意大，
 * 超过就按**读不出**处理——不截断、不猜。取值只住这一处；对应物是 `readFileHead` 那种有界头读。
 */
export declare const MAX_SESSION_LOG_BYTES: number;
/** 一条会话日志**整本**的读取结果。判别联合：调用方只映射落点，不必自己记得「先 stat 再 read」。 */
export type WholeSessionLogRead = {
    readonly ok: true;
    readonly raw: Buffer;
}
/** 超过 {@link MAX_SESSION_LOG_BYTES}：`size` 是 stat 读到的字节数；**一个字节都没读**。 */
 | {
    readonly ok: false;
    readonly kind: 'too-large';
    readonly size: number;
}
/** stat 或 read 抛错；`stage` 区分是哪一步（详情两条原文不同，引用扫描同判「读不出」）。 */
 | {
    readonly ok: false;
    readonly kind: 'unreadable';
    readonly stage: 'stat' | 'read';
    readonly cause: unknown;
};
/**
 * 会话日志整本读取的**唯一入口**：先 `statFile`、比上限、再 `readFile`——绕过它直接读会把一份没有宿主上限的日志整本压进内存。
 * 读错误**不折成缺席**（ADR-0039）：抛出原样进 `unreadable` 的 `cause`，由调用方按自己的落点翻译；上限**等于**时仍照常读。
 */
export declare function readWholeSessionLog(fs: Pick<FsPort, 'statFile' | 'readFile'>, path: string): Promise<WholeSessionLogRead>;
/** 这个名字是不是规范日志（任意一代）。附件引用扫描用它区分"老一代日志"与"读不懂的旁文件"。 */
export declare function isCanonicalSessionLogName(name: string): boolean;
/**
 * 同一个会话目录里可以并存多代日志；只读版本号最大的那代（新代含旧代记录且更晚）：读旧代 = 截尾快照，拼接 = 重复计数。
 * 明文（无 `.zstd`）不在此列：本插件的读法逐帧解 zstd，明文得走另一条解码路。
 */
export declare function pickSessionLog(names: readonly string[]): string | undefined;
/** 记录喂入面：逐帧 walker 的「切行 JSON.parse + 统计 + 停机」实现，
 *  `stopped` 用函数读，避免闭包写入在 TS / ESLint 眼里成了「永远为假」。 */
export interface RecordFeeder {
    readonly stats: SessionLogStats;
    readonly feed: (line: string) => void;
    readonly isStopped: () => boolean;
}
export declare function createRecordFeeder(onRecord: (record: SessionRecord) => void | false): RecordFeeder;
/** 逐帧 walker 的选项：`tolerateTruncatedTail` 只给前缀读，`shouldStop` 只给可取消的检索扫描。 */
export interface WalkSessionLogOptions {
    readonly tolerateTruncatedTail?: boolean;
    /** 取消位：帧边界与每喂一行各问一次；为 `true` 时按停机处理，后面的帧不再解。 */
    readonly shouldStop?: () => boolean;
    /** 累计解压明文字节上限（防 zstd RLE 炸弹 OOM）；默认 {@link MAX_SESSION_LOG_BYTES}。 */
    readonly maxDecompressedBytes?: number;
    /** 字节级行预过滤（供只消费特定记录类型的热路径跳过 85% 无关 `JSON.parse` 与 UTF-8 解码）：
     *  仅当整行字节既不含任一 `lineContains` 针也不含 `\\u` / `\\/` 转义时跳过；会漏计 `records`/`unparsedLines`，故对账/详情不启用。 */
    readonly lineContains?: Buffer | readonly Buffer[];
}
/**
 * 逐帧走一遍日志，每条记录交给回调。回调返回 `false` = **提前停机**；停机后 `stats` 只是停机前那部分，别拿来做全量对账。
 * `tolerateTruncatedTail` 只给**前缀读**用（尾巴切在帧中间时丢掉不完整的那一帧）；读整本的调用方不传——截断必须响亮失败。
 *
 * **必须逐帧解压**：`zstdDecompressSync` 对拼接的多帧只回第一帧且不报错（Node 26.4 实测），
 * 所以这里不按「相邻帧拼一批一次解」做优化——那条路会静默少读数据。
 */
export declare function walkSessionLog(raw: Buffer, onRecord: (record: SessionRecord) => void | false, options?: WalkSessionLogOptions): SessionLogStats;
/**
 * 日志的 **header**：第一行即 header（`type: 'session'`，含 `id` 与 `cwd`）。实测逐字：
 * `{"type":"session","version":4,"id":…,"createdAt":…,"cwd":"…"}`。按 `type` 找**第一条**并停机——
 * 坏一行前缀不该让整条日志判不出身份；找不到回 `undefined`，帧坏了照抛（读不出来 ≠ 没有 header）。
 */
export declare function readSessionHeader(raw: Buffer, options?: {
    readonly tolerateTruncatedTail?: boolean;
}): SessionRecord | undefined;
