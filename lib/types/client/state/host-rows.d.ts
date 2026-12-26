import type { PickItem } from './batch-selection-store.js';
export interface HostRowInfo {
    /** 槽位宿主投影的标题；守卫只读登记，不读 DOM 文本。 */
    readonly title: string;
    /** 在跑的行点整行也不选：与置灰的勾选框同口径（级联遇在跑成员整组拒绝）。 */
    readonly live: boolean;
}
/** 一台可见行登记现场：登记 / 查找 / 渲染快照 / 两个 hook / 收场。 */
export interface HostRowsScene {
    /** 行槽位开关登记一行：模式内与模式外都要登记（守卫进模式的那一帧就得有标题）。 */
    register(sessionId: string, info?: HostRowInfo): void;
    /** 标题/运行态变了就地更新：**不注销、不重登记**，否则这一行会被挪到登记序末尾。 */
    update(sessionId: string, info: HostRowInfo): void;
    /** 行槽位开关卸载时调用：那一行已经离开渲染树，登记跟着走（多实例按 owners 计数）。 */
    unregister(sessionId: string): void;
    /** 守卫与全选共用的一行读数：可勾选时交回登记；未登记或在跑回 `undefined`。 */
    pickable(sessionId: string): HostRowInfo | undefined;
    /** 只看「登记过没有」，不看跑不跑（模式内整行点击守卫用它判吞不吞这一下）。 */
    registered(sessionId: string): HostRowInfo | undefined;
    /** 当场读「当前可见」的可选行（事件路径与测试用）。 */
    readVisible(): PickItem[];
    /** 渲染侧快照（脏了才重读登记；干净时回同一引用）。 */
    snapshot(): readonly PickItem[];
    /** 渲染侧只读快照 + 订阅；`enabled === false` 不订阅也不读登记。 */
    useVisible(enabled: boolean): readonly PickItem[];
    /** 槽位组件共用的登记生命周期：挂载登记、卸载注销；标题/运行态变化只走更新口。 */
    useRegistration(sessionId: string, info: HostRowInfo): void;
    reset(): void;
}
export declare function createHostRowsScene(): HostRowsScene;
export declare function registerHostRowInfo(sessionId: string, info?: HostRowInfo): void;
export declare function updateHostRowInfo(sessionId: string, info: HostRowInfo): void;
export declare function unregisterHostRowInfo(sessionId: string): void;
/** 守卫与全选共用的一行读数（默认场景）。 */
export declare function pickableRowOf(sessionId: string): HostRowInfo | undefined;
/** 模式内整行点击守卫用它判「吞不吞这一下」（默认场景）。 */
export declare function registeredHostRowOf(sessionId: string): HostRowInfo | undefined;
/** 当场读「当前可见」的可选行（默认场景）。 */
export declare function readVisibleSelectableRows(): PickItem[];
/** 渲染侧快照（默认场景）。 */
export declare function getVisibleSelectableRowsSnapshot(): readonly PickItem[];
/** 渲染侧只读快照 + 登记订阅（生产走 Provider 的那一份；测试无 Provider 回退默认场景）。 */
export declare function useVisibleSelectableRows(enabled: boolean): readonly PickItem[];
/** 槽位组件共用的登记生命周期（生产写进 Provider 的那一份；测试无 Provider 回退默认场景）。 */
export declare function useHostRowRegistration(sessionId: string, info: HostRowInfo): void;
