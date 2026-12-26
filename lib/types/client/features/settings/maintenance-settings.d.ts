/**
 * 面板「维护」档（参考 `dsh-novel` 设置页：左导航 + 满高右区 + 底部操作条）：
 * 四个维护项共用左栏切换，全部预览（按条件命中清单 / 孤儿会话项目分布 / 孤儿附件缩略图廊）
 * 直接内联铺在右侧滚动区里仔细查看，不再塞进小弹窗；确认框只做最终确认与进度展示。
 * 挂载与切档均零请求，四项状态由面板壳上的 `useMaintenancePanel` 持有。
 */
import { type ReactElement } from 'react';
import { type Translate } from '../../lib/copy.js';
import type { MaintenanceDeps, MaintenancePanelState } from './use-maintenance.js';
export interface MaintenanceViewProps {
    readonly state: MaintenancePanelState;
    /** 按条件移入与孤儿确认框进度轮询需要的远端面。 */
    readonly deps: MaintenanceDeps;
    /** 文案（缺省 = 内置 zh；宿主 locale 服务缺席时也是它，见 `copy.ts`）。 */
    readonly t?: Translate;
}
export declare function MaintenanceView({ state, deps, t }: MaintenanceViewProps): ReactElement;
