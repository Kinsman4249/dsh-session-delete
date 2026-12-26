import { type Translate } from '../../lib/copy.js';
import { type DetailFrame } from './use-detail-frame.js';
import { type SubagentList } from './subagent-section.js';
import { type SessionDetailWire } from '../../../shared/wire.js';
/** 详情的导航面（孩子视图的开与回）：类型定义在这里（控制器 `import type` 避免环）；孩子一律按 id 交接。 */
export interface DetailNav {
    /** 只在主体是清单选中那条时交出（单级判据，唯一实现）。 */
    readonly onOpenChild?: (childId: string) => void;
    /** 与 `onOpenChild` 同进同出的意图预取：hover/focus 子会话行时先把它的详情读进来。 */
    readonly onPrefetchChild?: (childId: string) => void;
    /** 孩子视图的返回目标；title 是原文（未命名兜底由视图按 t 处理）。 */
    readonly parentContext?: {
        readonly title: string;
        readonly onBack: () => void;
    };
}
/** 信息表的一行：标签 + 值（`title` 只在原文值得展开时给，不给就没有悬停提示；`code` 走等宽样式）。 */
export interface DetailInfoRow {
    readonly label: string;
    readonly value: string;
    readonly title?: string;
    readonly code?: boolean;
}
/**
 * 「在完整详情中打开」的目标：命中的那条消息的时间戳（块上带同一个 `time`）与查询串（同一毫秒里有多块时按文字挑）。
 * 命中的块不在已加载的这一页 ⇒ 组件出「命中在更早一页 · 加载更早」，不静默放弃。
 */
export interface DetailJump {
    readonly time: number;
    readonly query: string;
    /** 期望对齐的主体（条目 id / sessionId）：给了就只在详情正画着它时尝试，避免用上一条详情的块误命中。 */
    readonly subjectId?: string;
}
export interface SessionDetailProps<S, D extends SessionDetailWire> {
    /** 详情帧：正文读路、分页读面与提问索引（目录槽由栏外壳另管）。 */
    frame: DetailFrame<S, D>;
    /** 主体身份（换条复位滚动、body 重挂载的 key、保持提示的判据都按它）。 */
    subjectId: string;
    /** 标题与大小与**选中行**配对：列表行给 display name 与大小，详情不重算。 */
    head: {
        readonly displayName: string;
        readonly sizeText: string | null;
    };
    /** 元信息行的定位读数（项目 / 模型）：由来源投影从已就绪的详情里折出；缺席 = 这条详情没有可展示的元信息。 */
    facts?: {
        readonly project: string;
        readonly models?: string;
    };
    /** 完整属性表（七行 / 五行），在「会话信息」弹层里渲染；首屏只保留元信息行。 */
    infoRows: readonly DetailInfoRow[];
    subagents?: SubagentList;
    busy: boolean;
    wide: boolean;
    onRetry: () => void;
    onBack: () => void;
    detailNav: DetailNav;
    /** 检索跳转目标：给了就在这一帧就绪后对齐到命中块（只对齐、不画落地框）；`undefined` = 普通打开。 */
    jump?: DetailJump | undefined;
    /** 跳转落地（滚到了或确认找不到）后回调：调用方据此清掉目标，后续重读不再滚。 */
    onJumpDone?: (() => void) | undefined;
    /** 详情头的一条明确提示（例：命中所在的子会话不在摘要里）：不静默把失败当成功。 */
    notice?: string | null;
    /** 多选态下的阅读页：标题旁挂一颗「多选预览」pill。 */
    previewing?: boolean | undefined;
    t: Translate;
}
export declare function SessionDetail<S, D extends SessionDetailWire>({ frame, subjectId, head, facts, infoRows, subagents, busy, wide, onRetry, onBack, detailNav, jump, onJumpDone, notice, previewing, t, }: SessionDetailProps<S, D>): import("react").JSX.Element;
