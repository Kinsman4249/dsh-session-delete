import { type Translate } from '../../lib/copy.js';
import { type DetailFrameView } from './use-detail-frame.js';
import type { ReadingState } from './reading-state.js';
import type { SessionDetailWire, TrashDetailPromptWire } from '../../../shared/wire.js';
interface ReadyBodyProps<S, D extends SessionDetailWire> {
    /** 详情帧：这里只消费 `pager` 那一格（翻页入口与分页失败面挂在它上面）；正文由上层拆成 `detail`。 */
    frame: DetailFrameView<S, D>;
    detail: D;
    reading: ReadingState;
    setReading: (next: ReadingState) => void;
    /** 整条会话的提问索引：用户块编号按它定（补入更早页后仍指同一句）。 */
    prompts?: readonly TrashDetailPromptWire[] | undefined;
    t: Translate;
}
/** 有内容：正文与工作步骤。两本账分开读：会话信息的计数是整条日志的，正文是分页取回的块
 *  （更早页由读者点「加载更早」，跳转走提问目录）；切条目靠 `key={subjectId}` 重挂载分页状态。 */
declare function ReadyBodyInner<S, D extends SessionDetailWire>({ frame, detail, reading, setReading, prompts, t, }: ReadyBodyProps<S, D>): import("react").JSX.Element;
export declare const ReadyBody: typeof ReadyBodyInner;
export {};
