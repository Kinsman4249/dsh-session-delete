import type { SearchPreviewWire } from '../../../shared/wire.js';
import type { PreviewTask, SearchScanOutcome } from '../../adapters/ports/search-port.js';
type PreviewMessage = {
    readonly index: number;
    readonly role: 'user' | 'assistant';
    readonly time: number;
    readonly text: string;
};
/** 预览结论：坏下标是用户输入问题，超限/读不出是这一条会话的问题，调用方各自翻译成原文。 */
export type PreviewRead = Extract<SearchScanOutcome, {
    kind: 'preview' | 'preview-error' | 'cancelled';
}>;
/** 预览三格窗口 + 命中序号（供数组输入复用）；`null` = 这个下标不是本次查询的命中或越界。 */
export declare function buildPreview(rowId: string, groupId: string, messages: readonly PreviewMessage[], query: string, messageIndex: number): SearchPreviewWire | null;
/** 两种来源共用取消、预算与错误判定；只有完整遍历才生成窗口和命中序号。 */
export declare function readPreview(task: PreviewTask, shouldStop?: () => boolean): PreviewRead;
export {};
