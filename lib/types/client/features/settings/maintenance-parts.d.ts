/**
 * 维护段共用块：段外壳、右区头、失败提示、结果横幅、空态与底部操作条。
 * 维护项只提供文案与子节点，外壳、图标尺寸与间距住这里，改一次各处同步。
 */
import type { ReactElement, ReactNode } from 'react';
import type { Translate } from '../../lib/copy.js';
import type { MaintenancePhase, MaintenanceSectionView } from './use-maintenance-section.js';
import type { MaintenancePanelState } from './use-maintenance.js';
/** 维护项共用外壳：滚动列按「头 / 正文 / 操作条」排，确认框挂在滚动域外（不跟着正文滚）。 */
export declare function MaintenancePane({ slot, header, action, confirm, children, }: {
    slot: string;
    header: ReactNode;
    action?: ReactNode | undefined;
    confirm?: ReactNode | undefined;
    children: ReactNode;
}): ReactElement;
export interface MaintenanceStatus {
    readonly text: string;
    readonly tone: 'idle' | 'busy' | 'error' | 'done' | 'found';
}
/** 维护项共用的右区头：标题 + 说明 + 可选状态读数 + 可选动作（各段不再各抄一份头部）。 */
export declare function PaneHeader({ title, hint, status, action, }: {
    title: string;
    hint?: string | undefined;
    status?: MaintenanceStatus | undefined;
    action?: ReactNode | undefined;
}): ReactElement;
/** 初始提示与空报告共用版式。检查入口只在头部，空报告不再显示操作条。 */
export declare function MaintenanceEmpty({ message, done, slot, }: {
    message: string;
    done?: boolean;
    slot?: string;
}): ReactElement;
/** 维护项的结果横幅：警示图标 + 说明行。 */
export declare function MaintenanceBanner({ slot, children }: {
    slot?: string;
    children: ReactNode;
}): ReactElement;
/** 维护项的底部操作条：左侧汇总、右侧唯一动作。`danger` 让主按钮走破坏色，默认中性主色。 */
export declare function MaintenanceActionBar({ summary, label, busy, disabled, danger, onClick, }: {
    summary: string;
    label: string;
    busy: boolean;
    disabled?: boolean | undefined;
    danger?: boolean | undefined;
    onClick: () => void;
}): ReactElement;
export declare function MaintenanceFailure({ slot, message, busy, t, onRetry, }: {
    slot?: string;
    message: string;
    busy: boolean;
    t: Translate;
    onRetry: () => void;
}): ReactElement;
export type MaintenanceCountKey = 'maintenance.orphans.count' | 'maintenance.attachments.count' | 'maintenance.attachments.navCount' | 'maintenance.projection.count';
/** 左栏项目分三组：批量写、检查与清理、设置。分组只改导航的组织方式，不改变右栏的档位与状态归属。 */
export type NavGroup = 'write' | 'check' | 'config';
/** 导航与页头使用同一份检查状态。 */
export declare function sectionStatus(input: {
    phase: MaintenancePhase | null;
    failure: string | null;
    count: number | null;
    countKey: MaintenanceCountKey;
    t: Translate;
}): MaintenanceStatus;
/** 按条件移入的左栏状态：筛选中 / 移入中 / 筛选失败 / 未筛选 / 命中 N 个。 */
export declare function filterStatus(filter: MaintenancePanelState['filter'], t: Translate): MaintenanceStatus;
/** 孤儿三段共用的头部装配：状态读数与「检查」按钮都由段自己的状态机给。 */
export declare function ScanHeader({ title, hint, status, section, t, }: {
    title: string;
    hint: string;
    status: MaintenanceStatus;
    section: Pick<MaintenanceSectionView<unknown>, 'busy' | 'scan'>;
    t: Translate;
}): ReactElement;
export declare function ScanEmpty({ section, status, t, }: {
    section: MaintenanceSectionView<unknown>;
    status: MaintenanceStatus;
    t: Translate;
}): ReactElement | null;
