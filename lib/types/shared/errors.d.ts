/**
 * 失败码的唯一家：域、动词码、路由自检码与两半共用的读法（ADR-0003）。
 * 失败信封的形状在 `wire-envelope.ts`；Node 半的错误映射在 `server/errors.ts`。
 */
/** 失败码的域。与宿主官方域（`workspace/*`、`session/*`…）不重名。 */
export declare const SESSION_DELETE_ERROR_DOMAIN = "sessiondelete";
/** 五个**动词码**（本文件那张表）。`io` 是唯一兜底。 */
export declare const VERB_CODES: readonly ["live", "not-found", "trash-empty", "project-missing", "io"];
export type VerbCode = (typeof VERB_CODES)[number];
/** 三个**路由自检码**：请求本身不对，不是一次操作的结果（它们带 HTTP 状态，见 `api/dispatch.ts`）。 */
export declare const ROUTE_CODES: readonly ["bad-method", "not-found-route", "bad-request"];
export type RouteCode = (typeof ROUTE_CODES)[number];
/** 完整码（`sessiondelete/<后缀>`）：`Record` 是闸，加后缀忘了这里或写错字面量都编译不过。 */
export type AllCodeSuffix = VerbCode | RouteCode;
export declare const SESSION_DELETE_CODES: Record<AllCodeSuffix, `sessiondelete/${AllCodeSuffix}`>;
/** 值是不是 `<域>/<名>` 形状的失败码。只判形状，不判域是否在册。 */
export declare function isDomainErrorCode(value: unknown): value is string;
/** `error.code` 是不是本仓的失败形状：只认前缀，后缀在不在册是 {@link verbCodeOf} 的问题。 */
export declare function isSessionDeleteCodeError(error: unknown): boolean;
/** `error.code` 折回动词词：前缀与后缀两件都成立才交回；路由自检码与别域的码一律 `undefined`。 */
export declare function verbCodeOf(error: unknown): VerbCode | undefined;
