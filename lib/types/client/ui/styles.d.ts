/**
 * 装一份样式表，返回只摘这一枚的清理函数。重复激活时先摘掉同标记的旧表（HMR 换代或旧版本残留），
 * 再挂新的——这样 CSS 文本总是当前模块这一份，而不是被幂等标记挡在旧文本上。
 */
export declare function installStyles(): () => void;
/** 装上两个捕获阶段的监听器，返回摘除函数。重复调用会装两套，所以调用点只该是 `apply` 的一个 effect。 */
export declare function installPointerModality(): () => void;
/** 最近一次输入是否来自指针（仅本插件自用）。 */
export declare function isPointerModality(): boolean;
