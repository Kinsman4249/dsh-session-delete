import { type TrashDetailAttachmentWire } from '../../shared/wire.js';
import type { Translate } from '../lib/copy.js';
/**
 * 一条消息的全部附件，顺序照日志（用户先发图后发文件）。`align` 是这一行的对齐：用户行靠右、助手行靠左。
 * `failed` 按 `attachmentId` 记：同一内容哈希可能被引用多次，裂一次就不再画破图。
 */
export declare function AttachmentStrip({ attachments, t, align, }: {
    attachments: readonly TrashDetailAttachmentWire[];
    t: Translate;
    align?: 'start' | 'end';
}): import("react").JSX.Element | null;
