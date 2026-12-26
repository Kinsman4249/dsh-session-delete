/** 日志记录的最小面：回收站的 `SessionRecord` 与归档的 `CorpusEvent` 都是这个形状。 */
export interface SessionRecordLike {
    readonly type?: string;
    readonly time?: number;
    readonly data?: unknown;
}
/** 一条参与检索的消息。`index` 是「第几条可检索消息」，从 0 起；预览按它寻址。 */
export interface CorpusMessage {
    readonly index: number;
    readonly role: 'user' | 'assistant';
    readonly time: number;
    readonly text: string;
}
/** 单条会话的抽取预算：正文总字符数上限，防「压缩包小、解出来巨大」。 */
export interface ExtractBudget {
    readonly maxChars: number;
}
/** 抽取结果：要么正常结束并报条数与字符数，要么超预算整条作废。 */
export type ExtractResult = {
    readonly ok: true;
    readonly count: number;
    readonly chars: number;
} | {
    readonly ok: false;
    readonly kind: 'too-large';
};
export interface MessageExtractor {
    /** 喂一条日志记录。回调停机后不再产生消息，但**继续计字符**：预算是整条会话的属性，不是一页的属性。 */
    feed(record: SessionRecordLike): void;
    /** 已经确定超出预算（调用方可据此提前停止解码后续记录，省掉白读）。 */
    isExhausted(): boolean;
    /** 收尾：可重复调用，回同一个结果。 */
    finish(): ExtractResult;
}
/**
 * 造一个抽取器。`onMessage` 返回 `false` 表示调用方「够了、不再收命中」（例如本页命中数已满）——
 * 它只停**收集**，不停**计账**：后续消息继续计字符，`finish()` 仍按整条会话报 `ok / too-large`。
 * 这样预算闸属于会话、分页属于传输，任何页都不会出现「先给了命中、后来又说没搜完」的半截结论。
 */
export declare function createMessageExtractor(onMessage: (message: CorpusMessage) => void | false, budget: ExtractBudget): MessageExtractor;
