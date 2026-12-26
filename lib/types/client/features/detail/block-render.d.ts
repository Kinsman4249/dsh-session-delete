/**
 * 详情正文的**块渲染**：用户 / 助手 / 折叠块（思考、工具、注入、系统、压缩摘要）怎么画，
 * 以及「工作步骤」四档展开语义。块视图词汇（哪些块算过程内容、
 * 连续过程块怎么收组）住 `detail-blocks.ts`，这里只消费。
 *
 * 阅读排版：用户块是编号提问行（`ask`），助手块是「助手 + 时间 + 复制」行 + 左对齐回复；
 * 工作步骤与提问、回复左对齐，收起时显示摘要，展开时显示原文。
 * 整条消息复制直接取 block.text。读渲染后的选区会丢失 Markdown 标记，还可能带上时间和按钮文案。
 */
import type { ReactNode } from 'react';
import { type CopyKey, type Translate } from '../../lib/copy.js';
import { type TrashDetailBlockWire } from '../../../shared/wire.js';
/** 工作步骤展示档位（学宿主那四档；回收站轮次都已结束，所以只落成「过程块显示多少」）；判据住本文件的 `VIEW_MODES` 与 `tests/client/features/detail/`。 */
export type ViewMode = 'compact' | 'standard' | 'detailed' | 'verbose';
export declare const VIEW_MODES: readonly {
    readonly key: ViewMode;
    readonly label: CopyKey;
}[];
interface BlockRenderContext {
    open: ReadonlySet<string>;
    toggle: (id: string) => void;
    probe: string;
    t: Translate;
    /** 用户提问的序号（1 起，画成 01 / 02 徽标）。只有会话正文渲染会给。 */
    turn?: number | undefined;
}
export declare function renderBlock(block: TrashDetailBlockWire, context: BlockRenderContext): ReactNode;
export {};
