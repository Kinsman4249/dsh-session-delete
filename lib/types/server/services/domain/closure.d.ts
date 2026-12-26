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
/** 归属回溯只沿依赖子会话（`origin:'subagent'` 或 `'side'`）的父链：普通 fork 的 `parentSession` 只是来源，不继承父的工作区归属。 */
export interface OwnershipNode extends ClosureNode {
    readonly parentSessionId?: string;
    readonly subagent: boolean;
    readonly side?: boolean;
}
/** 依赖子会话的 header `origin` 判据：只收 `subagent` 与 `side`；普通 fork / rewind / 缺席都不是依赖子会话。 */
export declare function isDependentOrigin(origin: string | undefined): boolean;
/** 依赖子会话：`subagent` 或 `side`；普通 fork / rewind 不继承也不进组。 */
export declare function isDependentSession(node: {
    readonly subagent: boolean;
    readonly side?: boolean;
}): boolean;
/** 依赖子会话的 `子(bare) → 父(bare)` 映射：只有 `subagent` / `side` 建边，普通 fork / rewind / 缺失 origin 自然截断。
 *  同一 bare 重复出现时首见胜，与全局去重口径一致。 */
export declare function dependentParentMap(nodes: readonly OwnershipNode[]): Map<string, string>;
/** 沿依赖子会话父链回溯自身与所有祖先（均按 bare 归一、防环）；非依赖会话只含自身。 */
export declare function dependentChainOf(parents: ReadonlyMap<string, string>, id: string): string[];
/** 有效工作区归属的 bare id 集合：直接归账的会话，加上沿依赖子会话父链可回溯到归账祖先的后代。
 *  子代理与 side 不是宿主工作区账本的一员；它的归属从祖先继承。 */
export declare function ownedBaresOf(owned: Iterable<string>, nodes: readonly OwnershipNode[]): Set<string>;
/** parent(bare) 的传递闭包：深度不限、防环、首见去重（都按 bare 比）；结果不含根自己。
 *  真出现环时代价是「少数一条」，不是把清单读挂死。 */
export declare function closureOf<N extends ClosureNode>(children: ReadonlyMap<string, readonly N[]>, root: string): N[];
/** 同一条记录两代写法只认第一次出现（保原序）；全局去重只有这一处实现。 */
export declare function firstByBare<N extends ClosureNode>(members: readonly N[]): N[];
/** 整表语料 → 根闭包组：`parentSessionId` 不在 `known` 里的依赖子会话（`subagent` / `side`）各自成一组。
 *  组内后代走 `closureOf`，`claimed` 让一条记录只归第一个认领它的根。
 *  后代也必须是依赖子会话（`subagent` / `side`）起源：普通 fork 的 `parentSession` 只是来源记录，不穿过它收孩子（否则会误删分支）。
 *  组序与成员序按语料原序；「已知父为什么排除」住 `verbs/orphan-subagents.ts`。 */
export declare function orphanRootsOf<N extends ClosureNode & {
    readonly parentSessionId?: string;
    readonly subagent: boolean;
    readonly side?: boolean;
}>(corpus: readonly N[], known: Iterable<string>): {
    root: N;
    parentSessionId: string;
    members: readonly [N, ...N[]];
}[];
