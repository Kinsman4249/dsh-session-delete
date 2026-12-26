/**
 * `Modal`（**照抄** `@deepseek-ai/dsh-client-ui-primitives@0.2.0-rc.2` 的 Modal 与 useModalLayer，
 * 出处与三条改写规则见 `ui.css` 头注）：整视口蒙层 + 居中卡片，portal 到 `document.body`。
 *
 * **保留下来的行为**（官方"用户真的依赖"的那几条，`references/practices.md` 点名了 Modal 的焦点与
 * Escape）：`role="dialog"` + `aria-modal` + `aria-label`（标题即是可及名）、蒙层点击关闭、
 * Escape 关闭、Tab 在框内循环、打开时把焦点送进框（首个 `[data-modal-autofocus]`；标记了却不可聚焦、
 * 或没有标记，就首个可聚焦元素，再没有就框本体）、关闭后把焦点还给打开它的那个元素、自动焦点不留焦点环
 * （`data-dsh-automatic-focus`，宿主主题读它来抑制 outline——键盘导航或 blur 即恢复）；标题用 `h1`
 * （模态是 top layer 里作用域的第一枚标题，指南 `dialog`）。
 *
 * **砍掉的**（本插件用不到，砍掉是为了不摊开官方整个 Modal API）：
 * - `description` / `headless` / `className` / `contentClassName` / `onKeyDownCapture` /
 *   `backdropBlur` / `shortcutModal`：本插件各确认框都是"标题 + 正文 + 两个按钮"的同一形状。
 * - **官方的多层栈**（`layers` WeakMap + `closeTopModal` / `isBehindModal`）：那是给"对话框里还能再开
 *   对话框、且宿主菜单也在抢 Escape"的场景准备的。本插件同一时刻只会有一个确认框，所以这里只保留它
 *   的**判据本身**——Escape 只在"自己就是文档里最后一个 `[role="dialog"][aria-modal="true"]`
 *   或 `[role="menu"]`"时生效（`isTopLayer`，名单与判据住 `ui/top-layer.ts`）。这一条不能省：
 *   菜单/对话框先后打开时，"谁在最上面谁收 Escape"是用户能看见的规矩。
 * - **输入法合成守卫**（`observeComposition`）：本插件的对话框里没有文本输入框，不可能处在合成态。
 */
import { type ReactElement, type ReactNode } from 'react';
export interface ModalProps {
    open: boolean;
    /** 应用侧关闭（蒙层点击、Escape、关闭钮都走它）。 */
    onClose: () => void;
    /** 标题：同时也是对话框的可及名。 */
    title: string;
    /** 关闭钮的可及名（本地化文案，由调用面给）。 */
    closeLabel: string;
    /** 动作行（取消／确认）。 */
    footer?: ReactNode;
    /** 忙碌中的确认框仍保留关闭钮作为焦点落点，但向辅助技术声明不可关闭。 */
    busy?: boolean;
    children?: ReactNode;
}
export declare function Modal({ open, onClose, title, closeLabel, footer, busy, children }: ModalProps): ReactElement | null;
