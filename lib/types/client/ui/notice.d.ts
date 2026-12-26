/**
 * 一段**状态回执行**：清理后的中性 / 成功 / 警告摘要。不是失败块，也不冒充检查状态；没有话说时整块不画。
 * 住中立模块（回收站面板与「维护」档共用）：面板不该为一个回执行去 import 维护段模块。
 */
import type { ReactElement } from 'react';
export interface NoticeProps {
    readonly message: string | null;
    /** 旧面板块用过的下边距；「维护」档段内间距由父级 gap 给，默认不加。 */
    readonly gapBelow?: boolean;
    /** 默认 warning（附件失败 / 跳过、孤儿清理回执）；纯成功回执用 success，中性说明用 muted，失败原文用 error。 */
    readonly tone?: 'warning' | 'success' | 'muted' | 'error';
    /** 旧面板块的 `data-dsh-session-delete` 槽位名（测试与样式钩子兼容）；省略则不渲染该属性。 */
    readonly slot?: string;
}
export declare function Notice({ message, gapBelow, tone, slot }: NoticeProps): ReactElement | null;
