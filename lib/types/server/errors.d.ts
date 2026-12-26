/** 失败的**结构与措辞**：码与前缀读法住 `shared/errors.ts`（ADR-0003），这里只做动词抛错、回滚措辞，
 *  以及宿主抛出物 → 过线失败信封的映射（`toRemoteFailure`）。 */
import { type RemoteFailure, type RouteCode, type VerbCode } from '../shared/wire.js';
import { type FailureText } from '../shared/failure-text.js';
export { attachFailureText, failureText } from '../shared/failure-text.js';
/** 一次失败的结构：码、上屏原文、可选 cause 与结构化附带物（对齐官方 `rpcErrorSchema` 第三件）。 */
export interface VerbError extends Error {
    code: string;
    details?: Record<string, unknown>;
    cause?: unknown;
}
export declare function verbError(code: VerbCode, message: string, cause?: unknown, details?: Record<string, unknown>, text?: FailureText): VerbError;
/** 带**文案码**的动词失败：句子归浏览器半（`failure.*` 键），这里只交码与插值参数。 */
export declare function verbErrorText(code: VerbCode, text: FailureText, message: string, cause?: unknown, details?: Record<string, unknown>): VerbError;
/** `trash-empty` 的原文：有具体条目就点名那个 id，拿不到时只报通用那句。 */
export declare function trashEmpty(entryId?: string): VerbError;
export declare function routeError(code: RouteCode, httpStatus: number, message: string, text?: FailureText): VerbError & {
    httpStatus: number;
};
/** 一条回滚步骤失败的标签句：label 说「这一步在退什么」，原文带出那一步抛的东西。
 *  调用方不许另抄格式，否则同一个失败会上屏三个说法。 */
export declare function rollbackReason(label: string, error: unknown): string;
/** 原错误保留，回滚失败作为 `details.rollbackFailures` 上线；内层的回滚失败要并进来。
 *  **原错误 details 的其余键原样保留**：孤儿清理的部分回执挂在它上面，整份替换会把已删除报成 0。 */
export declare function withRollbackFailures(error: unknown, failures: readonly string[]): VerbError;
/** 把任意抛出物折成失败信封里的三件（本文件唯一那张映射表）。
 *  已经是远程失败 / 带官方形状 code / 我们的动词码 ⇒ 原样过桥，details 一起带；
 *  宿主类型化错误（自身或 cause 链上）⇒ 映射成 `live` / `not-found`；动词把它包成 `io` 时只挂在 cause 上。
 *  其余 ⇒ `io`，message 保留原文。返回线上形状，不是 `Error`。 */
export declare function toRemoteFailure(error: unknown): RemoteFailure;
