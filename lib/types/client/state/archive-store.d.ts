import { type RevisionScene } from './revision-store.js';
export type ArchiveRevisionScene = RevisionScene;
export declare function createArchiveRevisionScene(): ArchiveRevisionScene;
export declare function invalidateArchive(scene?: {
    readonly archiveRevisions: ArchiveRevisionScene;
}): void;
/** 供归档查询订阅（生产走 Provider 的那一份；测试无 Provider 回退默认场景）。 */
export declare function useArchiveRevision(): number;
export declare function resetArchiveStore(): void;
