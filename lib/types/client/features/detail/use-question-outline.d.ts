/**
 * 提问目录的读侧编排：当前那句（跟着正文滚动走）、点一条之后的补页循环，以及落位那一下的滚动。
 * 四条判据：**跳转不是一次请求**（从尾往前逐页补直到进窗，上限 `JUMP_PAGE_LIMIT`；补页的滚动补偿只在
 * `use-detail-pager` 一个主人）；**落位不画高亮框**（整行套环在正文里是一个大白框）；
 * **当前那句只在已加载的块里找**；**换主体就收手**（跳转账的基线属于起跳那条，`prompts` 身份一变作废）。
 */
import { type RefObject } from 'react';
import type { TrashDetailBlockWire, TrashDetailPromptWire } from '../../../shared/wire.js';
import { type ClientStore } from '../../state/value-store.js';
/** 一次跳转最多连续补多少页（每页 30 块）：防「点最老那句」把一次点击变成几十个串行请求。 */
export declare const JUMP_PAGE_LIMIT = 20;
/** 跳转落位时目标行离滚动容器顶的距离（px）：标题区已固定在滚动容器外，正文只需自身顶留白。 */
export declare const JUMP_SCROLL_MARGIN_PX = 18;
/** 滚动容器顶往下这么多像素内算「这一句已经在顶上」（按 68px 的落位口径）。
 *  `update()` 若在目标那一行 `break`，当前这句会被判给上一句。 */
export declare const ACTIVE_EDGE_PX = 68;
export type OutlineNotice = 'tooFar';
export interface OutlineHandle {
    /** 当前那句的可订阅单元：正文滚动只通知订阅它的目录组件，不把详情帧 / 面板根拖进重渲染。 */
    readonly activeId: ClientStore<string | null>;
    readonly busyId: string | null;
    readonly notice: OutlineNotice | null;
    /** 点一条：已加载直接滚过去，没加载就补页到它进窗。 */
    readonly jump: (id: string) => void;
}
interface QuestionOutlineInput {
    readonly prompts: readonly TrashDetailPromptWire[] | null;
    readonly blocks: readonly TrashDetailBlockWire[];
    readonly olderCursor: number | null;
    readonly loadingOlder: boolean;
    /** 更早一页读失败的原文：补页循环据此收账，不然会一直等一个不会来的下一页。 */
    readonly olderFailure: string | null;
    readonly onLoadOlder: () => void;
    readonly scrollRef: RefObject<HTMLDivElement | null>;
    /** 详情栏这一刻在不在 DOM 里：宽档常驻，窄档下钻后才画。ref 不是 state——下钻时 `scrollRef.current`
     *  才补上而 `prompts` / `blocks` 没变，只靠 ref 会漏挂滚动监听。 */
    readonly paneMounted: boolean;
    /** 详情保持期：目录跟着上一条的帧顶住，但不再接受跳转（也不续页）。 */
    readonly disabled?: boolean;
}
export declare function useQuestionOutline({ prompts, blocks, olderCursor, loadingOlder, olderFailure, onLoadOlder, scrollRef, paneMounted, disabled, }: QuestionOutlineInput): OutlineHandle;
export {};
