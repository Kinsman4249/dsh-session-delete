/**
 * 宿主**主视图**的一处窄面：删掉当前打开的会话时把它关掉，撤销恢复后把它重开。
 * 宿主常驻 `Session` 的 `removed` 是**粘性**的（`dsh-api-session-controller/lib/client.js` 的 `handleRemoved()`
 * 只置位，`handleSessionAdded()` 只 merge 摘要、从不清它），除非把
 * 常驻实例本身丢掉：所以关闭/重开是**一段生命周期**，不是一个 id——`afterDelete` 只记我们自己关过的，
 * `afterRestore` 只重开记过的；两次重开排队时只有最新那条会打开（等待住 `pending-open.ts`）。
 * 归档时 `clearMain()` 的判据在 `dsh-client-ui-workspace/lib/client.js`。
 * 不 import 宿主客户端包（AGENTS.md 红线）：只通过 `ctx.get('uiWorkspace')` 可选读服务，形状不符/缺席安静退回。
 */
import type { ClientContextLike } from '../lib/context.js';
/** 一台主视图收尾现场：绑定宿主 / 关主视图 / 重开 / 遗忘 / 收场。 */
export interface MainViewScene {
    /** 入口激活时绑一次；之后每次调用再读服务（客户端插件激活顺序早于 `uiWorkspace` 也没关系）。 */
    bind(ctx: ClientContextLike): void;
    /** 测试/场景收场：记忆清空、在等的重开作废。 */
    reset(): void;
    /** 删除成功后调用：当前主视图若在这批里，把它关掉并记下"这一条是我们关掉的"（供撤销重开）。 */
    afterDelete(sessionIds: readonly string[]): void;
    /** 撤销恢复成功后调用：把**我们自己关掉的**那几个会话重新打开（只认 `afterDelete` 记过的）。 */
    afterRestore(sessionIds: readonly string[]): void;
    /** 面板恢复已经替这些会话完成结算：只忘掉我们关过的那几条，不重开、不抢焦点。 */
    forget(sessionIds: readonly string[]): void;
}
export declare function createMainViewScene(): MainViewScene;
/** 入口激活时绑一次（默认场景）。 */
export declare function bindMainView(ctx: ClientContextLike): void;
/** 测试专用：默认场景的主视图现场归零（记忆清空、在等的重开作废）。 */
export declare function resetMainView(): void;
/** 删除成功后调用（默认场景）：当前主视图若在这批里，把它关掉并记下。 */
export declare function afterDelete(sessionIds: readonly string[], scene?: {
    readonly mainView: MainViewScene;
}): void;
/** 撤销恢复成功后调用（默认场景）：重开我们自己关掉的会话。 */
export declare function afterRestore(sessionIds: readonly string[], scene?: {
    readonly mainView: MainViewScene;
}): void;
/** 面板恢复后遗忘（默认场景）：只忘、不重开。 */
export declare function forgetMainView(sessionIds: readonly string[], scene?: {
    readonly mainView: MainViewScene;
}): void;
