import type { ProjectGroup } from '../../ui/trash-view.js';
/** 单个项目组默认每批渲染的条数：避免上千行归档会话一次性挂入 DOM 拖慢界面。 */
export declare const GROUP_PAGE_SIZE = 100;
export interface ListSelection<R> {
    /** 多选模式：入口在工具排（「多选」/「退出多选」），模式内点行说的是"勾/取消"。 */
    readonly selectMode: boolean;
    readonly checked: ReadonlySet<string>;
    /** 勾中的**行本身**，按清单从上往下排（页脚要标题时用这一份，别再从 groups 重算一遍）。 */
    readonly checkedRows: readonly R[];
    /** 按**清单从上往下**排好的勾选 id（页脚两颗与批量执行都读这一份）。 */
    readonly checkedIds: readonly string[];
    /** 已勾选但被折叠、窗口或检索过滤挡住的行，仍计入批量动作。 */
    readonly hiddenCheckedIds: readonly string[];
    /** 键盘 ↑↓ 与下钻走这个顺序：**只含展开的组内当前已展开渲染窗口**（没挂进 DOM 的行，方向键与范围勾选别跨过去）。 */
    readonly ordered: readonly R[];
    readonly allCollapsed: boolean;
    /** 仅看已选：清单列只显示已勾选的行，导入清单后自动进入；批量动作仍按完整勾选集合执行。 */
    readonly selectedOnly: boolean;
    /** 方法一律写成**属性声明**：面板会把它们摘下来传给导航/行组件，实现体也都不读 `this`——方法简写会被
     *  `unbound-method` 误报。 */
    /** 这个组折没折（平铺组恒 false：折叠集里就算混进平铺键也不作数）。 */
    isCollapsed: (projectDir: string) => boolean;
    /** 返回该组当前可见窗口内应渲染的行切片；分组未折叠但超出窗口时按每批页宽增量展开。 */
    visibleRowsOf: (group: ProjectGroup<R>) => readonly R[];
    showMoreInGroup: (projectDir: string) => void;
    /** 若目标行落在该组当前渲染窗口之后，把窗口扩到覆盖该行，供检索跳转或选中时自动显现。 */
    revealRow: (id: string) => void;
    enterSelect: (seedId?: string) => void;
    /** 整批替换（包括隐藏勾选），不继承旧的范围锚点。 */
    replaceChecked: (ids: readonly string[], code: string) => void;
    /** 在“仅看已选”与完整清单之间切换；没有勾选时不允许进入。 */
    toggleSelectedOnly: () => void;
    readonly selectionCode: string | undefined;
    exitSelect: () => void;
    toggleGroup: (projectDir: string) => void;
    toggleAllGroups: () => void;
    toggleCheck: (id: string) => void;
    /** Shift+点 / Shift+↑↓：按 `ordered`（可见行）序将「锚点→id」整段对齐到锚点当前状态
     *  （Gmail 规则：锚点勾着就整段勾上，取消着就整段取消）；锚点缺失/不在 `ordered` ⇒ 退化
     *  `toggleCheck(id)`（范围只跨可见行）。锚点 = 最近一次 `toggleCheck` 或带 seed 的 `enterSelect`。 */
    rangeCheck: (id: string) => void;
    /** 剔除指定的勾选项，如底栏的取消隐藏勾选。 */
    uncheckIds: (ids: readonly string[]) => void;
    /** 组头那颗：说的是"这个项目的全部会话"，折叠起来的行也算。勾满再点 = 整组取消。 */
    toggleGroupCheck: (group: {
        rows: readonly R[];
    }) => void;
    /** 「全选」只作用于清单当前可见的行（展开组 + 当前渲染窗口；多选检索时是命中行）。勾满再点 = 取消这些行。 */
    toggleVisible: (rows: readonly R[]) => void;
    /** 视图交回当前可见的分组范围（多选态检索命中的过滤结果）；`null` = 按完整分组算。只影响可见序与范围勾选，
     *  勾选集合与页脚仍读全量。 */
    setScopeGroups: (groups: readonly ProjectGroup<R>[] | null) => void;
    groupFullyChecked: (group: {
        rows: readonly R[];
    }) => boolean;
    groupPartiallyChecked: (group: {
        rows: readonly R[];
    }) => boolean;
}
export declare function useListSelection<R>({ rows, groups, idOf, pageSize: rawPageSize, }: {
    rows: readonly R[] | null;
    groups: readonly ProjectGroup<R>[];
    idOf: (row: R) => string;
    pageSize?: number;
}): ListSelection<R>;
