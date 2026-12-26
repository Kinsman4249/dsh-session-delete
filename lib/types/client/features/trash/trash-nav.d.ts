import type { KeyboardEvent as ReactKeyboardEvent, RefObject } from 'react';
/**
 * 导航要的面。`ordered` 是屏幕上的顺序（只含展开的组）；`drillEnabled` 是这一档支不支持整行下钻。
 * 选中、勾选、回退和焦点动作都由调用方注入。
 */
export interface TrashNavInput<R> {
    ordered: readonly R[];
    /** 行身份（回收站 = 条目 id，归档 = 会话 id）：调用方给模块级稳定函数，别逐渲染换引用。 */
    idOf: (row: R) => string;
    selectedId: string | null;
    selectMode: boolean;
    drillEnabled: boolean;
    drilled: boolean;
    /** 动作都是**属性声明**：被摘下来交接，实现体不读 `this`；方法简写会被 `unbound-method` 报成可疑。 */
    select: (row: R, options?: {
        drill?: boolean;
    }) => Promise<void>;
    toggleCheck: (rowId: string) => void;
    /** 多选态 Shift+↑/↓ 范围勾选。 */
    rangeCheck: (rowId: string) => void;
    /** 非多选态焦点在行上按 X：进入多选并勾上该行。 */
    enterSelect: (rowId: string) => void;
    back: () => void;
    focusRow: (rowId: string) => void;
    /** Esc 的作用域（面板根节点）：**焦点在面板外**的 Esc 不归清单；根还没挂上时无从判断，不处理。 */
    scope: RefObject<HTMLElement | null>;
}
export interface TrashNav {
    /** `aria-activedescendant` 的那条 id：选中行不在 DOM 里时是 `null`。 */
    readonly activeDescendantId: string | null;
    /** 清单里唯一拿着 `tabIndex=0` 的那一行；清单空时是 `null`。 */
    readonly tabStopId: string | null;
    /** 清单交回事件所在行。点行勾选不会切换详情，所以焦点与选中行可能不同。 */
    onListKeyDown: (event: ReactKeyboardEvent<HTMLElement>, rowId: string | null) => void;
}
/** 焦点在页面空地或 document 上时，按面板内处理。 */
export declare function isPanelKeyTarget(event: KeyboardEvent, scope: RefObject<HTMLElement | null>): boolean;
export declare function useTrashNav<R>(input: TrashNavInput<R>): TrashNav;
