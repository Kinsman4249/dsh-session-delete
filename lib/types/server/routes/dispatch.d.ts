import type { AttachmentScopeOption, DeleteDeps } from '../deps.js';
import { type PurgeSelections } from './purge-selections.js';
import { type BinaryResponse, type JsonBody, type RouteContext, type RouteSpec, type SliceDeps } from './route-table.js';
/** 适配器归一后的一次请求：`rest` 是插件前缀之后的段名（如 `/list`）。 */
export interface ApiInput extends Pick<RouteContext, 'prepareApply'>, AttachmentScopeOption {
    readonly method: string;
    readonly rest: string;
    readonly search: URLSearchParams;
    readonly body: JsonBody;
    /** 宿主 bridge 的请求关闭信号；缺席（老适配器 / 单测）时用一枚永不 abort 的信号。 */
    readonly signal?: AbortSignal;
}
/** 适配器归一后的一次响应：JSON 信封或二进制字节，状态码与头由适配器写。 */
export type ApiResult = {
    readonly kind: 'json';
    readonly status: number;
    readonly body: unknown;
} | {
    readonly kind: 'binary';
    readonly body: BinaryResponse;
};
/** 段名的 404 与方法的 405 只在这里判一次；空段名按插件前缀显示，避免 404 原文出现一个空串。 */
export declare function resolveRoute(method: string, rest: string): RouteSpec;
/** 切片只建一次：收窄对象在 dispatcher 构造期固定，请求路径只做引用选择。 */
export declare function slicesOf(full: DeleteDeps): SliceDeps;
/** 分发函数：查段 → 方法闸 → 读面 → 处理。 */
export type Dispatch = (input: ApiInput) => Promise<ApiResult>;
export type AgentDispatcher = Dispatch & {
    readonly issueSelection: PurgeSelections['issue'];
    readonly watchEntries: PurgeSelections['watch'];
};
/** 路由执行器：查段 → 方法闸 → 读面 → 处理；返回归一结果。组合根只建一次。 */
export declare function createDispatcher(deps: DeleteDeps, options?: {
    readonly purgeSelectionAvailable?: () => boolean;
}): AgentDispatcher;
