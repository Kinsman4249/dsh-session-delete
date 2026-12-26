import { ROUTES, type ApplyAction, type RouteBody, type RouteName } from '../../shared/routes.js';
import type { z } from 'zod';
import type { CoreDeps, DeleteDeps, RemovalDeps } from '../deps.js';
import type { AttachmentsPort } from '../adapters/ports/attachments-port.js';
import type { TrashEntry } from '../services/trash/entry.js';
/** 请求体：`json` 才读下来（GET 一律不读；读两遍会把流消费掉）。 */
export type BodyKind = 'none' | 'json';
/** 读的是 wire 那一格（`ROUTES.x.body`）：无字段与查询串段不读，带 JSON 字段的段读一次。 */
export declare function bodyOf(route: {
    readonly body: RouteBody;
}): BodyKind;
/** 到达序：`pure` 不进链；`chained` 进链；函数形式给 `/apply` 用（`count` 是纯读）。 */
export type Purity = 'pure' | 'chained' | ((body: JsonBody) => 'pure' | 'chained');
/** 清册读面：`none` 不读、`list` 先对账、`raw` 索引快照；与纯度是两条独立的轴。 */
export type ReadKind = 'none' | 'list' | 'raw';
export type JsonBody = Record<string, unknown> | null;
/** 附件段的二进制落地：处理函数交回字节与安全头，分发器按它写 200（失败仍是 JSON 信封）。 */
export interface BinaryResponse {
    readonly body: Buffer;
    readonly contentType: string;
    readonly disposition: 'inline' | 'attachment';
    readonly filename?: string;
}
/** 不带清册读面的段也可读取请求的取消信号。 */
export interface RouteContext {
    readonly signal: AbortSignal;
    /** 仅进程内的工具适配器提供。在写队列内复核授权，交出本批固定的成员与清册读面。 */
    readonly prepareApply?: (deps: DeleteDeps) => Promise<DeleteDeps>;
}
/** 路由交给处理函数的读能力：读段与 `/empty` 只能从这一面取行，不能自己挑 `list()` / `raw()`（`/apply` 的写动词读面归动词自己）。 */
export interface RouteRead extends RouteContext {
    rows(): Promise<readonly TrashEntry[]>;
}
/** deps 切片（ADR-0032）：每段只声明自己要的那一面；段的 run 里长出超面调用是编译错。
 *  dispatch 也只按这一格注入（运行期收窄住 `src/server/routes/dispatch.ts` 的 `slicesOf`）。 */
export type RouteSlice = 'core' | 'removal' | 'full' | 'attachment';
/** 切片名 → 依赖面：{@link RouteSpec.run} 的 deps 参数类型与 `depsFor` 的返回类型都从这一格取。 */
export type SliceDeps = {
    core: CoreDeps;
    removal: RemovalDeps;
    full: DeleteDeps;
    attachment: CoreDeps & {
        readonly attachments: AttachmentsPort;
    };
};
interface BaseRouteSpec<S extends RouteSlice> {
    /** 这一行吃哪一格 deps：dispatch 按它注入，`run` 的 deps 参数类型也跟着它走。 */
    readonly slice: S;
    readonly method: 'GET' | 'POST';
    readonly body: BodyKind;
    readonly purity: Purity;
    /** 同源取数闸（ADR-0033）：只有能被别的页面渲染消费的段需要，判据住 `connection-route.ts`。 */
    readonly fetchGate?: 'same-origin';
    /** 请求体字段闸（ADR-0090）：**由分发器在边界调一次**，返回这一段的 typed 字段。
     *  只有 none / query 无 JSON 字段。 */
    readonly parse?: (body: JsonBody) => JsonBody;
}
/** `read:'none'` 的 JSON 段：处理函数拿请求体与取消信号，签名里不摆 `rows()`。 */
export interface NoReadJsonRouteSpec<S extends RouteSlice = RouteSlice> extends BaseRouteSpec<S> {
    readonly read: 'none';
    readonly response: 'json';
    /** 声明成函数属性而不是方法：方法签名是双变的，显式标注更宽的 deps 能绕过切片闸；属性按逆变校验。 */
    readonly run: (deps: SliceDeps[S], body: JsonBody, context: RouteContext) => Promise<unknown>;
}
/** `read: 'list' | 'raw'` 的 JSON 段：处理函数拿请求体与读面；`query` 不在这里（段名表里只有二进制段需要查询串）。 */
export interface ReadJsonRouteSpec<S extends RouteSlice = RouteSlice> extends BaseRouteSpec<S> {
    readonly read: 'list' | 'raw';
    readonly response: 'json';
    readonly run: (deps: SliceDeps[S], body: JsonBody, read: RouteRead) => Promise<unknown>;
}
/** JSON 段（两种读面的并集）：`response` 是 `json` 的行都归它；按 `read` 再分成拿不拿读面两形。 */
export type JsonRouteSpec<S extends RouteSlice = RouteSlice> = NoReadJsonRouteSpec<S> | ReadJsonRouteSpec<S>;
/** 二进制段：只有 `/attachment`；处理函数直接拿查询串，交回字节与安全头。 */
export interface BinaryRouteSpec<S extends RouteSlice = RouteSlice> extends BaseRouteSpec<S> {
    readonly read: 'none';
    readonly response: 'binary';
    readonly run: (deps: SliceDeps[S], query: URLSearchParams) => Promise<BinaryResponse>;
}
export type RouteSpec<S extends RouteSlice = RouteSlice> = JsonRouteSpec<S> | BinaryRouteSpec<S>;
/** 各行的并集（表的值类型）：每行由自己的 `slice` 与 `response` 字面量定型，`run` 的 deps 面随之收窄。 */
export type AnyRouteSpec = {
    [S in RouteSlice]: RouteSpec<S>;
}[RouteSlice];
/** 行的决定半：只写 `slice` / 纯度 / 读面 / 处理；`method` 与 `body` 由 `defineRoute` 从段名表取。
 *  none 行的 `run` 可少写形参（探测段没有可读的入参）。 */
interface NoneJsonDecision<S extends RouteSlice> {
    readonly slice: S;
    readonly purity: Purity;
    readonly read: 'none';
    readonly response?: 'json';
    readonly fetchGate?: 'same-origin';
    readonly run: (deps: SliceDeps[S], body: JsonBody, context: RouteContext) => Promise<unknown>;
}
/** 读行：`run` 恰好三参——少接一个就是「带读面声明却拿不到读面」的死接线，多一个或少一个都判成 `never`。 */
type ReadJsonDecision<S extends RouteSlice, R extends (deps: SliceDeps[S], body: JsonBody, read: RouteRead) => Promise<unknown>> = {
    readonly slice: S;
    readonly purity: Purity;
    readonly read: 'list' | 'raw';
    readonly response?: 'json';
    readonly fetchGate?: 'same-origin';
    readonly run: R;
} & (Parameters<R>['length'] extends 3 ? unknown : {
    readonly run: never;
});
/** 二进制行：`run` 恰好两参——`query` 是寻址入参，少接一个就只剩不会寻址的处理器。 */
type BinaryDecision<S extends RouteSlice, R extends (deps: SliceDeps[S], query: URLSearchParams) => Promise<BinaryResponse>> = {
    readonly slice: S;
    readonly purity: Purity;
    readonly read: 'none';
    readonly response: 'binary';
    readonly fetchGate?: 'same-origin';
    readonly run: R;
} & (Parameters<R>['length'] extends 2 ? unknown : {
    readonly run: never;
});
/** 段名表的键：与 `RouteName`（每项的 `path`）是两个域，`defineRoute` 拿键去段名表取那一格。 */
type RouteKey = keyof typeof ROUTES;
/** 段名键 → 行的条目：`name` 是这条目自己的段名键，组装器按它派生键——键与段名同一个字面量，错不开。 */
type RouteEntry<N extends RouteKey> = {
    readonly name: N;
    readonly spec: AnyRouteSpec;
};
/** 一行路由 = 段名 + 决定半：`method` / `body` 从 `ROUTES[name]` 派生，纯度 / 读面 / 切片 / 处理由调用方给。
 *  三个重载按 `read` 与 `response` 分派 `run` 的形；交回条目而不是裸行，行文里没有第二个可写错的段名。 */
export declare function defineRoute<N extends RouteKey, S extends RouteSlice>(name: N, decision: NoneJsonDecision<S>): RouteEntry<N>;
export declare function defineRoute<N extends RouteKey, S extends RouteSlice, R extends (deps: SliceDeps[S], body: JsonBody, read: RouteRead) => Promise<unknown>>(name: N, decision: ReadJsonDecision<S, R>): RouteEntry<N>;
export declare function defineRoute<N extends RouteKey, S extends RouteSlice, R extends (deps: SliceDeps[S], query: URLSearchParams) => Promise<BinaryResponse>>(name: N, decision: BinaryDecision<S, R>): RouteEntry<N>;
/** `/apply` 六个动作的静态纯度：动作名单由键派生，唯一识别器也只认这些键。
 *  事实源是 `src/shared/apply-actions.ts` 的 `APPLY_ACTION_INDEX`，这里只投影；`satisfies` 是编译闸。 */
export declare const APPLY_ACTION_TABLE: {
    delete: "chained";
    restore: "chained";
    purge: "chained";
    count: "pure";
    'orphan-clean': "chained";
    unarchive: "chained";
};
/** 本表自认的动作序（与 `shared/apply-actions.ts` 的规范序等值，由 `apply-actions-matrix.test` 双向钉住；不另起同名导出）。 */
export declare const ROUTE_APPLY_ACTIONS: readonly ApplyAction[];
/** `run` 拿到的请求体**已经过边界解析**（`ROUTES[].body` 那一格）：这里只做类型落地——
 *  字段形状仍由同一份 {@link BODY_SCHEMAS} 声明，不另写校验。忘了取 typed 视就会在字段访问处编译错。 */
export declare function fieldsOf<S extends z.ZodType>(body: JsonBody, _schema: S): z.infer<S>;
/** 段名表逐行：键由 `createRouteTable` 派生；`Record<段名, AnyRouteSpec>` 是闸，漏段编译不过。 */
export declare const ROUTE_TABLE: Record<RouteName, AnyRouteSpec>;
/** 段名 → 那一行；不认识的段名回 `undefined`。必须问 `Object.hasOwn`：`constructor` 这类
 *  原型属性名会从索引读里「查到」一个函数，把未知路径判成已知路由。 */
export declare function routeOf(rest: string): RouteSpec | undefined;
export {};
