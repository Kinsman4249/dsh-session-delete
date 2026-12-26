/** 维护筛选只提交没有被已选祖先覆盖的根。小清单用预览给出的统一 id，大清单在分块前按宿主 id 别名匹配。
 *  保留原序；有环且没有外部祖先时，以最先遇到的成员代表该环。 */
export declare function foldCoveredRoots(ids: readonly string[], descendants: ReadonlyMap<string, readonly string[]>, keyOf?: (id: string) => string): string[];
