export interface RevisionScene {
    /** 通告一次「这一档的可见性变过了」。 */
    invalidate(): void;
    /** 当前修订号（当场读；显式 reload 用来同步消费当拍已达修订）。 */
    read(): number;
    /** 供组件订阅：修订号进 `useGatedRefresh` 的修订集合。 */
    use(): number;
    /** 场景收场：修订号归零（订阅者随组件卸载自行退订）。 */
    reset(): void;
}
export declare function createRevisionScene(): RevisionScene;
