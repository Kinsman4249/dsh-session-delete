/**
 * 详情正文的**文字与时间读法**（纯函数，无 React）：时间戳降级、活跃跨度、块摘要、注入来源标签、
 * 工具状态词。判据住在这一层：给同样的日志形状，正文到处是同一句人话。
 */
import { type Translate } from '../../lib/copy.js';
/** 日志里那两个时间戳缺省时的降级（`src/server/services/trash/detail.ts` 把初值写成 0，读不到就是 0）。 */
export declare function timeText(ms: number): string;
/** 活跃跨度：不足一天给小时、超过给天；两端任一缺省就不答（不把「不知道」报成任何量级）。 */
export declare function spanText(from: number, to: number, t: Translate): string | undefined;
export declare function firstLine(text: string): string;
export declare function toolSummary(result: string, args: string): string;
/** Markdown 块的摘要去掉粗体星号（与宿主 ReasoningRow 同一手法）；纯文本块照原样。 */
export declare function markdownSummary(text: string): string;
/** 来源标签 + 悬停原串：认不出的 kind 收进「其他上下文」，原串留在 title。 */
export declare function injectionLabel(kind: string, t: Translate): {
    text: string;
    title: string;
};
export declare function toolStatus(status: 'ok' | 'error' | 'unfinished', t: Translate): string;
