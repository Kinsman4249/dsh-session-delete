/**
 * `Toast`（**照抄** `@deepseek-ai/dsh-client-ui-primitives@0.2.0-rc.2` 的 Toast，出处与三条改写规则
 * 见 `ui.css` 头注）：顶部居中的一次性横幅——滑入、全不透明停留、淡出，然后回调 `onDone` 让 owner
 * 卸载它。用 body portal 渲染，免得被有 transform / filter 的祖先困在它的盒子里。
 *
 * **保留下来的行为**：
 * - 时长只有一个来源：`holdMs` 同时驱动卸载计时器与样式表的淡出延迟（后者以 `--dsh-toast-hold`
 *   自定义属性读它）⇒ 两者不可能再对不上、把横幅卡在淡出中途卸载。
 * - 同一个 `holdMs` 下，父组件重渲染**不延长**寿命（`onDone` 走 ref，不进 effect 依赖）。
 * - 完成回调拿到的永远是最新的 `onDone`；已经淡完的动作不再接输入（CSS 里那张表面本就穿透点击）。
 * - `tone="success"` 自带官方那枚圆圈对勾（此时忽略传入的 `icon`）。
 *
 * **砍掉的**：`anchor`（把横幅对齐到某个元素的水平中心——本插件的撤销提示就是窗口居中）、
 * `actions[].prefix`（动作文案前的连接词，本插件只用「撤销」两个字）。**没砍 `text`/`icon`/`tone`/
 * `holdMs`/`actions`/`onDone`**：唯一的调用点这几样都在用。
 * **本插件加的**：`paused`（撤销在飞时冻结停留与淡出，失败原文要落回同一条横幅；官方没有这个开关）；
 * `detail`（排在动作按钮之后的副行槽位，撤销横幅放写入进度行，避免块级节点把按钮挤到下一行）；
 * `regionLabel` / `closeLabel` 与随之而来的三条行为（**焦点不加权重的三条，见
 * `references` 里 `persistent-toast-notifications` 指南**）：① 焦点在横幅里的控件上时**暂停自动熄灭**
 * （否则键盘用户 Tab 到「撤销」后 6s 横幅消失、焦点掉回 `body`）；② 显式关闭钮（`closeLabel`），
 * 可聚焦但不自动抢焦点；③ 横幅统一挂进 `role="region"` 的容器（同一处，读屏能按区域名找回来），
 * 手动关掉时把焦点还给挂载那一刻的落点。
 */
import { type ReactElement, type ReactNode } from 'react';
export interface ToastAction {
    label: string;
    onClick: () => void;
    /** 在飞/不可用时按灰并挡住点击（Toast 是本地配方，动作面按调用点的需要长）。 */
    disabled?: boolean;
}
export interface ToastProps {
    /** 已解析好的横幅文案（本地化由调用面负责）。副行走 `detail`，主句保持纯文本。 */
    text: string;
    /** 排在动作按钮之后的副行（如在飞进度行）：主句与行内按钮先落第一行，块级副行另起第二行，不把按钮挤下去。 */
    detail?: ReactNode;
    /** 前导 glyph；`tone="success"` 时被忽略（那一档自带对勾）。 */
    icon?: ReactNode;
    tone?: 'success';
    /** 全不透明停留时长；缺省 3000。 */
    holdMs?: number;
    /** 句尾的行内动作（照着句子的顺序排）。 */
    actions?: readonly ToastAction[] | undefined;
    /** 暂停自动熄灭：这一趟还有下文（撤销在飞），先把横幅留着——失败原文要靠它上屏。
     *  焦点停在横幅里的控件上时组件自己也走这一档（见 `focusInside`），两条合并生效。 */
    paused?: boolean | undefined;
    /** 横幅容器的可及名（`role="region"`）：缺省不建容器，直接挂 `body`（直接渲染原语的测试面如此）。 */
    regionLabel?: string | undefined;
    /** 显式关闭钮的可及名；缺省时不出关闭钮（同上的原语直渲面）。 */
    closeLabel?: string | undefined;
    /** 淡出完成时调用一次：在这里卸载。 */
    onDone: () => void;
}
export declare function Toast({ text, detail, icon, tone, holdMs, actions, paused, regionLabel, closeLabel, onDone, }: ToastProps): ReactElement;
