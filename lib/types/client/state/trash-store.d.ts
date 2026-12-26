import { type RevisionScene } from './revision-store.js';
/** 一台回收站修订台：戳一下 / 订阅 / 收场。 */
export type TrashRevisionScene = RevisionScene;
export declare function createTrashRevisionScene(): TrashRevisionScene;
/** 兼容自由函数：给了场景就用它，缺席（旧调用点与测试）才委托默认场景的实例。 */
export declare function invalidateTrash(scene?: {
    readonly trashRevisions: TrashRevisionScene;
}): void;
/** 供面板订阅（生产走 Provider 的那一份；测试无 Provider 回退默认场景）。 */
export declare function useTrashRevision(): number;
