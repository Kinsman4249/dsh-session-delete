import { type ApplyAction, type RouteName } from '../../shared/routes.js';
import { type AnyRouteSpec, type RouteSpec } from './route-spec.js';
export * from './route-spec.js';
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
/** 段名表逐行：键由 `createRouteTable` 派生；`Record<段名, AnyRouteSpec>` 是闸，漏段编译不过。 */
export declare const ROUTE_TABLE: Record<RouteName, AnyRouteSpec>;
/** 段名 → 那一行；不认识的段名回 `undefined`。必须问 `Object.hasOwn`：`constructor` 这类
 *  原型属性名会从索引读里「查到」一个函数，把未知路径判成已知路由。 */
export declare function routeOf(rest: string): RouteSpec | undefined;
