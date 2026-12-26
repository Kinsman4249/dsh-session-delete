/**
 * 命中预览（右栏）：以命中为中心的三格窗口 + 命中导航 + 动作。
 *
 * 三条口径：
 * ① **只画窗口，不画整本**：命中消息是开窗文本（Node 半以命中为中心切好），邻句是截断文本。这里不做二次裁剪——
 *    裁剪口径住在 `src/server/services/trash/search-text.ts` 一处，界面照画。
 * ② **动作按组根**：恢复 / 彻底删除作用于**整组**（与清单行一致，见 `src/server/services/trash/groups.ts` 的 `groupOf`），
 *    所以页头说明这条命中属于哪个会话；命中在子会话时另起一行说明「正文取自子会话日志」。
 * ③ **危险档不用实心红**：整页唯一那块实心红留给页脚的不可恢复动作，
 *    这里的「彻底删除…」是安静的红（`QUIET_DANGER`），与行内动作同一档。
 */
import type { ReactElement, ReactNode } from 'react';
import type { SearchPreviewWire } from '../../../shared/wire.js';
import type { Translate } from '../../lib/copy.js';
export interface SearchPreviewProps {
    readonly preview: SearchPreviewWire;
    /** 组根显示名（面板清单给的）。 */
    readonly groupTitle: string;
    /** 命中来自子会话（同组）：头部已经画了组根名，这里只说明"正文取自子会话日志"。 */
    readonly fromChild: boolean;
    /** **整条会话**内的命中序号（0 起）与总数（不是搜索结果页已加载的那几条）。 */
    readonly hitIndex: number;
    readonly hitCount: number;
    /** 由服务端给的相邻命中是否存在：导航是会话域事实，不拿「本页加载了几条」冒充到底。 */
    readonly canPrev: boolean;
    readonly canNext: boolean;
    readonly onPrev: () => void;
    readonly onNext: () => void;
    readonly onOpenDetail: () => void;
    readonly onRestore: () => void;
    readonly onPurge: () => void;
    /** 两颗动作的文案由调用方给：回收站档是恢复 / 彻底删除，归档档是解除归档 / 移入回收站。 */
    readonly restoreLabel: string;
    /** 主动作图标：缺省是回收站的「恢复」箭头；归档档换官方 `unarchive-outline`（与行内解除归档同一枚）。 */
    readonly restoreIcon?: ReactNode;
    readonly purgeLabel: string;
    /** 危险档：只有**不可恢复**的动作才染红（回收站的彻底删除）；归档的移入回收站可恢复，不染。 */
    readonly purgeDanger: boolean;
    readonly busy: boolean;
    /** 这颗动作的失败原文（检索态替换了清单行这一落点：预览自己得像行一样把原文摆出来）。 */
    readonly failure?: string | null;
    /** 窄档下面板只剩这一页：给一颗「返回清单」（宽档没有这个入口）。 */
    readonly onBack?: (() => void) | undefined;
    readonly t: Translate;
}
export declare function SearchPreview({ preview, groupTitle, fromChild, hitIndex, hitCount, canPrev, canNext, onPrev, onNext, onOpenDetail, onRestore, onPurge, restoreLabel, restoreIcon, purgeLabel, purgeDanger, busy, failure, onBack, t, }: SearchPreviewProps): ReactElement;
