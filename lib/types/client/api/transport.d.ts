/**
 * 取数通道的**传输引擎**（从 remote.ts 拆出）：同源 fetch 一次往返 → 落地面 `RemoteOutcome`，
 * 永不抛；超时、调用方取消、非信封诊断与值形状闸都在这里收口（无 raw 层）。
 */
import { type AttachmentScope, type ROUTES } from '../../shared/routes.js';
import { type RemoteFailure, type WireValueGuard } from '../../shared/wire.js';
/** 一次请求的线上落地面：成功带值、失败带信封三件；两层都只此一种形状。 */
export type RemoteOutcome<T> = {
    ok: true;
    value: T;
} | {
    ok: false;
    failure: RemoteFailure;
};
export type RouteSeg = (typeof ROUTES)[keyof typeof ROUTES];
/** 非信封响应 → 一条失败。401/403 的纯文本是身份/归属失败，不是「回的不是信封」。 */
export declare function diagnosticFailure(status: number): RemoteFailure;
/** 一次普通请求的时长上限（探针另有更短的 5s 上限，见 {@link PROBE_TIMEOUT_MS}）。 */
export declare const REQUEST_TIMEOUT_MS = 30000;
/** 聚合读 / 批量写 / 清空的上限：工作量随盘上全量数据线性变长，共用 30s 会把「宿主还在干活」误判成超时。 */
export declare const SLOW_REQUEST_TIMEOUT_MS = 120000;
/** 进度是 300ms 轮询的遥测小读：半开连接最多冻结两秒，不能占满普通请求的 30 秒。 */
export declare const PROGRESS_TIMEOUT_MS = 2000;
/** 超时的中文原文：留作诊断线索；上屏走 `failure.channel-timeout`（见 `lib/failure.ts`、ADR-0107）。 */
export declare const REQUEST_TIMEOUT_MESSAGE = "\u53D6\u6570\u901A\u9053\u8D85\u65F6\uFF1A\u5BBF\u4E3B\u6CA1\u6709\u5728\u65F6\u9650\u5185\u56DE\u5E94";
/** 调用方自己中止这一趟（探测的 5s 上限）时的原文：与宿主超时分开，诊断才能指对人。 */
export declare const CALLER_ABORT_MESSAGE = "\u53D6\u6570\u901A\u9053\u6253\u4E0D\u901A\uFF1A\u8BF7\u6C42\u5DF2\u88AB\u8C03\u7528\u65B9\u4E2D\u6B62";
/** 成功信封里的值形状不对时的固定中文原文（判形住 `src/shared/wire.ts` 的 `WIRE_VALUE_GUARDS`）。 */
export declare const CHANNEL_SHAPE_MESSAGE = "\u53D6\u6570\u901A\u9053\u56DE\u7684\u503C\u5F62\u72B6\u4E0D\u5BF9";
/** 一次 HTTP 往返 → 落地面，**永不抛**：打不通、超时、非信封、值形状不对都归 `{ ok:false, failure }`；业务失败原样返回。
 *  超时用**自己的** `AbortController`，从发出算到正文读完；调用方 `signal` 与之联动，谁先 abort 都打断这一趟。 */
export declare function requestOutcome<T>(route: RouteSeg, payload: Record<string, unknown>, guard: WireValueGuard<T>, timeoutMs: number, signal?: AbortSignal, attachmentScope?: AttachmentScope): Promise<RemoteOutcome<T>>;
/** `createHttpRemote` 的可选覆盖：**生产不传**（按段用两档上限）。存在只为让超时支在测试里真的跑到，不必等 30/120 秒。 */
export interface HttpRemoteOptions {
    readonly timeoutMs?: number;
}
