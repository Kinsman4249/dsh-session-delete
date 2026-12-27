/** 只用于类型面：`@deepseek-ai/cordis` 留在 devDependencies，不是 peer、也不在运行期加载。 */
import type { Context } from '@deepseek-ai/cordis';
import { Config } from './config.js';
export declare const name = "@Kinsman4249/dsh-session-delete";
/** 可调项的 Config（native Schemastery）；为什么改回宿主 schema 库见 ADR-0110，未知键策略见 ADR-0111。 */
export { Config };
/**
 * 插件依赖：**只写字符串数组**（写成 `{ required, optional }` 会让插件停在 pending）。
 * 三项都是实测注入成功、且真正用到的宿主服务。**不进 inject 的**：`remote` 是浏览器半的服务
 * （asar `dsh-api-gateway/lib/client.js` 的 `super(ctx, "remote")`），Node 半挂的是 `ctx.typertGateway`；
 * `sessions` / `sessionProjectionCache` / `sessionPersistence` 按 `ctx.get(...)` 可选读
 * （inject 一个可能没挂的服务 = 整个插件 pending）；`agents` 同样可能迟到，缺席时用 `ctx.inject` 等。
 * `connection` 是取数通道的唯一承载者，缺席时插件停在 pending——可见的激活失败，而不是没有入口。
 */
export declare const inject: string[];
/** 装配顺序：配置归一 → 清单 → 端口 → 在场能力 → 动词依赖 → 分发器 → exact Fetch 路由。
 *  路由用 `ctx.effect` 挂、disposer 归 fiber；重复 `(path, method)` 由宿主的 register 直接抛。 */
export declare function apply(ctx: Context, rawConfig?: unknown): void;
