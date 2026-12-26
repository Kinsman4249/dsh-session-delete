/**
 * 浏览器剪贴板写入（**照抄** `@deepseek-ai/dsh-client-ui-primitives@0.3.0-rc.1` 的
 * `src/client/clipboard.ts`；出处与改写规则见 `ui.css` 头注，差异列在下面）。
 *
 * 宿主会话流里每颗「复制」按钮走的都是这一条路：先异步 Clipboard API；缺席（jsdom、非安全上下文——
 * 用 `http://<LAN IP>` 打开面板就是这个档）或被拒（权限拒绝）再退回隐藏 textarea +
 * `execCommand('copy')`。兜底会改页面选区与焦点，所以写完把焦点还给触发它的那颗按钮——
 * 键盘用户不该因为点了一次复制就被扔回页首。
 *
 * 与官方的三处差异（都是减法）：
 * - 注释与命名改成本仓口径；官方那套 oxlint 抑制改成本仓 ESLint 的逐行抑制。
 * - 判定顺序、返回值与焦点还原逐字不动：调用方只认「有没有写成功」这一个事实。
 * - 不导出 `writeWithClipboardApi`：本插件只有 `writeClipboard` 一个入口。
 */
/**
 * 把文本写进宿主剪贴板：优先异步 Clipboard API，缺席或不接受时退回
 * `execCommand('copy')`。兜底只在触发它的用户手势仍有效时成功（选区被临时替换）。
 * @param text - 两条路径都传入原文，换行转换由浏览器或系统处理。
 * @returns 只有浏览器接受了这次写入才是 true。
 */
export declare function writeClipboard(text: string): Promise<boolean>;
