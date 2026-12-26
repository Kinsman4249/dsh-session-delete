import type { PickItem } from './batch-selection-store.js';
/** 现场里的一张请求：形状就是一条待移入回收站的会话，外加认领用的序号。 */
export interface DeleteActionRequest extends PickItem {
    readonly seq: number;
}
export interface DeleteActionScene {
    request(input: PickItem): void;
    /** 认领一次请求：每个请求对象只能被认领一次（跨组件重挂载仍只生效一次）。 */
    claim(expected: DeleteActionRequest): boolean;
    clear(expected: DeleteActionRequest): void;
    use(): DeleteActionRequest | null;
    reset(): void;
}
export declare function createDeleteActionScene(): DeleteActionScene;
/** 菜单行落下一次请求（委托进程场景的实例）。 */
export declare function requestDelete(input: PickItem): void;
/** 动作宿主读当前请求（委托进程场景的实例）。 */
export declare function useDeleteActionRequest(): DeleteActionRequest | null;
