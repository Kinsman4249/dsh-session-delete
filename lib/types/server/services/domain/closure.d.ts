/** 会话闭包（session closure）的唯一实现：`session-` 前缀归一 + 传递闭包 + 首见去重。
 *  零依赖纯部件：不碰盘、不碰端口类型，一个 import 都不许有。 */
/** 闭包里的一个节点：本部件只认这两个字段；端口的后代记录与语料的 SessionIdentity 都满足它。 */
export interface ClosureNode {
    readonly sessionId: string;
    readonly projectDir: string;
}
/** 会话 id 去掉 `session-` 前缀后的形状：两代宿主写法不同，归堆 / 去重一律按它比。 */
export declare function bareSessionId(id: string): string;
/** 一个 id 的全部可能写法，原写法在前：逐层问宿主时按这些写法问，宿主不替我们归一。 */
export declare function sessionIdShapes(id: string): string[];
/** parent(bare) 的传递闭包：深度不限、防环、首见去重（都按 bare 比）；结果不含根自己。
 *  真出现环时代价是「少数一条」，不是把清单读挂死。 */
export declare function closureOf<N extends ClosureNode>(children: ReadonlyMap<string, readonly N[]>, root: string): N[];
/** 同一条记录两代写法只认第一次出现（保原序）；全局去重只有这一处实现。 */
export declare function firstByBare<N extends ClosureNode>(members: readonly N[]): N[];
/** 整表语料 → 根闭包组：`parentSessionId` 不在 `known` 里的 subagent 各自成一组。
 *  组内后代走 `closureOf`，`claimed` 让一条记录只归第一个认领它的根。
 *  后代也必须是 subagent 起源：普通 fork 的 `parentSession` 只是来源记录，不穿过它收孩子（否则会误删分支）。
 *  组序与成员序按语料原序；「已知父为什么排除」住 `verbs/orphan-subagents.ts`。 */
export declare function orphanRootsOf<N extends ClosureNode & {
    readonly parentSessionId?: string;
    readonly subagent: boolean;
}>(corpus: readonly N[], known: Iterable<string>): {
    root: N;
    parentSessionId: string;
    members: readonly [N, ...N[]];
}[];
