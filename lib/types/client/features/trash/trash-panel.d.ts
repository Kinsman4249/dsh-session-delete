import { type Translate } from '../../lib/copy.js';
import type { PanelTabDeps } from './use-panel-tab.js';
import { type MaintenanceDeps } from '../settings/index.js';
/** 面板的依赖面：两个读 + 一段 `apply` + 清空 + 归档两读 + 维护；可调项与 Agent 权限的读写走宿主设置服务。
 *  无主子会话等检查是「维护」档的手动动作（ADR-0099），面板挂载与切档不自动扫。 */
export type TrashPanelDeps = PanelTabDeps & MaintenanceDeps;
export interface TrashPanelProps {
    deps: TrashPanelDeps;
    /** 文案（缺省 = 内置 zh，见 `copy.ts`：这不是"忘了传"，而是"这次没有 locale 服务"）。 */
    t?: Translate;
}
export declare function TrashPanel({ deps, t }: TrashPanelProps): import("react").JSX.Element;
