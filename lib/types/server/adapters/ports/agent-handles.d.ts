/** 捕获所需的 ctx 窄面：可选服务读法（`get`）、按依赖注入的子上下文（`inject`，晚挂载的 `agents` 靠它补装）与卸载钩子（`effect`）。
 *  有些 ctx / 假件没有后两者——那就只在 apply 时 `get` 一次，且不注册恢复。 */
export interface AgentCtxLike {
    get(name: string): unknown;
    inject?(names: readonly string[], callback: (child: {
        get(name: string): unknown;
    }) => void): void;
    effect?(execute: () => () => unknown, label?: string): unknown;
}
/** 一次捕获交回的句柄表：按会话 id `dispose`。没捕到 / 已经 dispose 过都是 no-op；dispose 本身的失败**原样抛出**，
 *  由 `evictLive` 记一条诊断；**会话是否已离场只看 live store**，不拿 agent 收尾的成败去改写在场三态。 */
export interface AgentHandleStore {
    dispose(sessionId: string): Promise<void>;
}
/**
 * 在 `ctx.agents` 上包一层 `resume` / `create`，把返回的 agent handle 的 dispose 按会话 id 记下。
 * - 原型方法感知：仅当服务自有 descriptor 存在时才按 descriptor 恢复，原型链方法直接 `Reflect.deleteProperty`。
 * - 多实例引用计数：热重载 / 双次安装共用句柄表与 `CAPTURED_AGENT_OWNERS`，仅最后一位卸载者才摘表并拆 wrapper。
 * - 句柄自清理：包装 `handle.dispose` 使宿主自身清理同步从表中摘除（避免双调 / 泄漏），并用 `FinalizationRegistry`
 *   兜底随 `handle.agent` 回收释放。
 */
export declare function captureAgentHandles(ctx: AgentCtxLike): AgentHandleStore;
