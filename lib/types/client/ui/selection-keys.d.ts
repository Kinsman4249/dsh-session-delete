/**
 * 多选态的快捷键判定（宿主侧栏的批量移入与面板两档共用一份）：按键 → 意图，以及「这一下该不该让给输入控件」。
 * 只做判定，不挂监听、不执行动作；谁监听、作用域多大、意图落成什么写动作，都归调用方。
 *
 * - `exit`：Esc（无修饰键）——退出多选；
 * - `all`：Ctrl/⌘+A——全选可见（勾满再按 = 取消）；
 * - `run`：Delete，或 ⌫（Mac 上 ⌘+⌫ 同义）——执行删除侧动作（移入回收站 / 彻底删除）；
 * - `alt`：Ctrl/⌘+Enter——执行恢复侧动作（恢复 / 解除归档）。
 * 输入法组字中的按键一律不算。
 */
export type SelectionKeyIntent = 'exit' | 'all' | 'run' | 'alt';
/**
 * 可编辑控件：方向键、Ctrl+A、Delete 在这里都归控件自己（光标、全选文字、删字）。
 * 注意：逗号**之前**全体是一个 `input` 复合选择器（多条 `:not(...)` 必须连续拼在 `input` 后面）；
 * 逗号之后才是并列的 textarea / select / contenteditable。重排或插行会让选择器静默变形。
 */
export declare const EDITABLE_SELECTOR: string;
/** 事件目标是否落在可编辑控件里（含自身）。 */
export declare function isEditableTarget(target: EventTarget | null): boolean;
export declare function selectionKeyIntent(event: KeyboardEvent): SelectionKeyIntent | null;
/** 意图的键帽文字：按平台写 Ctrl 或 ⌘；键名是专名，不进字典。 */
export declare function keyHint(intent: SelectionKeyIntent): string;
/** 按钮提示后面挂上键帽：`恢复 3 条 (Ctrl+Enter)`。 */
export declare function withKeyHint(label: string, intent: SelectionKeyIntent): string;
