import { type Translate } from '../../lib/copy.js';
import type { OneShotDeps } from '../../api/remote.js';
/**
 * 常驻的撤销提示宿主，挂 `shell.overlay`。两种来源共用：**当前横幅**优先；不在时顶上一条待显示的
 * 撤销失败（在飞期间横幅被覆盖/熄灭，失败原文不能跟着消失）。
 */
export declare function UndoToast({ deps, t }: {
    deps: OneShotDeps;
    t?: Translate;
}): import("react").JSX.Element | null;
