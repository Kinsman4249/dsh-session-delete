/** 「会话信息」弹层（从 session-detail.tsx 拆出）：属性表与计量读数。 */
import type { ReactElement } from 'react';
import type { Translate } from '../../lib/copy.js';
import type { SessionDetailWire } from '../../../shared/wire.js';
/** 信息表的一行：标签 + 值（`title` 只在原文值得展开时给，不给就没有悬停提示；`code` 走等宽样式；
 *  `copyable` 的行在值尾挂一颗按字段命名的复制钮，复制完整值）。 */
export interface DetailInfoRow {
    readonly label: string;
    readonly value: string;
    readonly title?: string;
    readonly code?: boolean;
    readonly copyable?: boolean;
}
/** 「会话信息」弹层：把七行属性与计量从正文首屏收进来；右缘 sheet（标题 + 属性 + 计量）。 */
export declare function SessionInfoModal({ open, onClose, head, infoRows, detail, t, }: {
    readonly open: boolean;
    readonly onClose: () => void;
    readonly head: {
        readonly displayName: string;
        readonly sizeText: string | null;
    };
    readonly infoRows: readonly DetailInfoRow[];
    readonly detail: SessionDetailWire;
    readonly t: Translate;
}): ReactElement;
