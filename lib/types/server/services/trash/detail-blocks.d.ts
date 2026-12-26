/**
 * 详情正文的块与分页缓冲：块构造、字符闸、`PageBuilder`、详情常量与依赖形状。
 */
import type { TrashDetailAttachmentWire, TrashDetailBlockWire, TrashDetailInjectionBlockWire, TrashDetailTextBlockWire, TrashDetailWire } from '../../../shared/wire.js';
import type { TrashEntry } from './entry.js';
import type { FsDetailPort } from '../../adapters/ports/fs-port.js';
export declare const SUBAGENT_SUMMARY_LIMIT = 200;
/** 每块文字的上限（字符）。正文、工具参数、工具结果各自吃这一刀。 */
export declare const PER_BLOCK_CHAR_CAP = 16000;
/** 一页最多多少块。 */
export declare const PAGE_BLOCK_LIMIT = 30;
/** 一页正文的总字符上限（块按日志顺序累计；单块超闸时仍保留一块）。 */
export declare const PAGE_CHAR_LIMIT = 500000;
/** 提问目录预览的字符上限：它是导航标签，不是正文的第二份抄本。 */
export declare const PROMPT_PREVIEW_LIMIT = 80;
export type TrashDetail = TrashDetailWire;
export type DetailDeps = {
    /** 详情自己直接要的三件（判目录在不在、挑日志、读日志）。对账不在这条路上，所以不需要 `listDirs`。 */
    fs: FsDetailPort;
    /** 路由交来的清册 **raw 行**：`/detail` 声明为 pure，读一次不能顺手对账——对账会写清册行，必须排在到达序链上。读面由路由记录选好（`read: 'raw'`）。
     *  代价是有意的：只有目录、清册还没这一行的手工搬入条目读不到（`/list` 对账后可见）。 */
    rows: () => Promise<readonly TrashEntry[]>;
    home: string;
};
/** 四个分页/截断参数（可调是为把策略单独验穿；生产走的就是这四个默认值，用例里钉着）。 */
export interface DetailLimits {
    perBlockChars: number;
    pageBlocks: number;
    /** 一页正文的总字符闸；缺省 `PAGE_CHAR_LIMIT`。 */
    pageChars?: number;
    /** 子会话摘要的条数闸；缺省 `SUBAGENT_SUMMARY_LIMIT`（条数闸 / 总数 / 合计判据住 `src/server/services/trash/detail-summary.ts`）。 */
    subagents?: number;
}
export declare const DEFAULT_LIMITS: DetailLimits;
export interface ContentPart {
    type?: string;
    text?: string;
    name?: string;
}
/** 一条记录的 `content[]` 里的附件块，映射成线上读数（形状只映射，不改判据——闸在 `attachmentsInContent` 里）。 */
export declare function attachmentWires(content: unknown): TrashDetailAttachmentWire[];
/** 单块闸：超过上限就截一刀并置标记。 */
export declare function clip(text: string, cap: number): {
    text: string;
    truncated: boolean;
};
/** 「这块有没有内容」的**唯一判据**：非空正文或至少一个附件。建块（`blockBody`）与出线收尾（`PageBuilder.finish`）都认这一支——判据写两遍就是两份会漂移的抄本。 */
export declare function hasContent(text: string, attachments: readonly TrashDetailAttachmentWire[]): boolean;
/** 提问索引的预览：空白折叠、超长带省略号。**按码点截断**，不按 UTF-16 码元——`slice` 会把代理对（emoji 等）切成孤立的一半，过线后显示成替换字符。 */
export declare function promptPreview(text: string): string;
/** 一块的正文：没内容 ⇒ 这块不建；否则过单块闸截一刀。 */
export declare function blockBody(rawText: string, attachments: TrashDetailAttachmentWire[], cap: number): {
    text: string;
    truncated: boolean;
    attachments: TrashDetailAttachmentWire[];
} | undefined;
export declare function textBlock(kind: TrashDetailTextBlockWire['kind'], time: number, rawText: string, attachments: TrashDetailAttachmentWire[], cap: number): TrashDetailTextBlockWire | undefined;
export declare function injectionBlock(time: number, sourceKind: string, rawText: string, attachments: TrashDetailAttachmentWire[], cap: number): TrashDetailInjectionBlockWire | undefined;
/** 一块在页级字符闸里占多少字符：正文与工具参数/结果都算；截断标记与附件元数据不计。 */
export declare function blockChars(block: TrashDetailBlockWire): number;
/**
 * 一页的有界缓冲：只留游标之前**最后** `pageBlocks` 块，且正文总量不超过 `pageChars`。`nextIndex` 数的是整条日志的块序（包括游标之后的块），
 * `buffer` 只装本页。工具结果可能落在游标之后：`toolByCallId` 让它在页内那个调用块上回填。
 *
 * 配对认的是**块对象**，不是 callId 这一格：宿主重试会让同一个 callId 建出两块，按 callId 摘映射会把仍在页内的另一块误摘成「未完成」
 * ——ADR-0026 决定 3 明令不许。所以每个 callId 挂一串页内块（按日志顺序），挤出谁就摘谁；常态只有一个元素，串是给非常态兜底的。
 */
export declare class PageBuilder {
    private readonly buffer;
    private readonly toolByCallId;
    private nextIndex;
    private chars;
    /** `end` 是本页的右边界（不含）：块序号大于等于它的不入页；`Infinity` = 从尾部取。 */
    private readonly end;
    private readonly limit;
    private readonly cap;
    private readonly pageChars;
    constructor(end: number, limit: number, cap: number, pageChars: number);
    /** 追加一块并回它在整条日志里的序号：id 用这个序号盖，页内只留最后 `limit` 块 / `pageChars` 字符。
     *  返回值**不管这块进没进页**都给（提问索引要拿它当游标），所以调用方不能拿返回值为空当"没入页"。 */
    add(block: TrashDetailBlockWire): string;
    /** 挤出页首：块数超限，或正文超字符闸（但至少留一块，游标才能前进）。 */
    private trim;
    /** 没带 callId 的调用块无从配对：照常入页（界面念「未完成」），只是不进配对串。 */
    private static pairable;
    private hook;
    /** 挤出页的块从它的配对串里按对象摘掉；串空了连 key 一起摘，不留空串。 */
    private unhook;
    /**
     * `tool/result` 回填：配给这一串里**最早那还没有结果**的调用块（同一个 callId 出两块时，结果按到达顺序配给先出的调用，两块各留一个读数）。
     * 两种情况落不了点，都不改写已经配上结果的块：调用块在更早的页里（那一页自己走一趟时配上）；结果条数多过页内待配的调用块。
     *
     * 落不了点就丢，不缓存：日志按时间落盘、结果恒在它的调用之后，逆序时这条结果无家可归、块停在未完成——为它把游标之后的结果正文
     * 留在手里，就拆掉了「只留当前页」这个内存界（ADR-0026 决定 3）。同一 callId 的前一块已被挤出页时，结果会配给页内后一块：
     * 宿主重试造出的双块没有可区分的结果序，宁可配对错位也不把仍在页内的块报成「未完成」——这是非常态兜底的代价，不另开缓存去修。
     *
     * 回填的正文也要计入页级字符闸：超了就挤页首，被挤掉的调用块会随更早一页重新走一遍日志、在那一页里配上同一个结果，不会丢成「未完成」。
     */
    result(callId: string, rawResult: string, isError: boolean, attachments: TrashDetailAttachmentWire[]): void;
    finish(): {
        blocks: TrashDetailBlockWire[];
        olderCursor: number | null;
    };
}
