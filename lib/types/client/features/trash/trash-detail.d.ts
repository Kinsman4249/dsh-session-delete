import type { TrashEntryWire } from '../../../shared/wire.js';
import type { TrashDetailLike } from '../../api/remote.js';
import { type DetailFrame, type DetailState, type DetailShellProps } from '../detail/index.js';
/** 详情主体只承诺清册那一行：孩子视图看的那条不在客户端清单里，没有只读数可配对（判据住 `TrashDetailLike`）；
 *  形状与通用详情读路同为 `DetailState`。 */
export type TrashDetailState = DetailState<TrashEntryWire, TrashDetailLike>;
export interface TrashDetailProps extends DetailShellProps {
    /** 详情帧（`use-detail-frame.ts`）：回收站档的读路来源 + 分页读面 + 提问目录，面板拼一次、这里原样转交。 */
    readonly frame: DetailFrame<TrashEntryWire, TrashDetailLike>;
}
export declare function TrashDetail({ frame, ...shell }: TrashDetailProps): import("react").JSX.Element;
