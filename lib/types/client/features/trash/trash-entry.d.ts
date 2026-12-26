import { type Translate } from '../../lib/copy.js';
import type { OneShotDeps } from '../../api/remote.js';
/** 宿主 `SidebarPanelIconOwnerProps`：请求的方形边长；`deps`/`t` 由 `deps+t` 注入面给。 */
export interface TrashPanelIconProps {
    size?: number | undefined;
    active?: boolean;
    /** 拖放移入回收站的写入链；glyph 本身不读它。 */
    deps: OneShotDeps;
    /** 文案（缺省 = 内置 zh，见 `copy.ts`）。 */
    t?: Translate;
}
export declare function TrashPanelIcon({ size, deps, t }: TrashPanelIconProps): import("react").JSX.Element;
