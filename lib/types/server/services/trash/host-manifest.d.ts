/**
 * 回收站清单的**宿主 storage domain 绑定**（从 `manifest.ts` 拆出）：官方 storage domain → `ManifestPort` 的薄适配
 * 与域声明 / 记录校验；纯分块存储状态机住 `manifest.ts`，本文件只做宿主侧接线。
 */
import type { Context } from '@deepseek-ai/cordis';
import { type ManifestPort } from './manifest.js';
/**
 * 清单的真实绑定：官方 storage domain → `ManifestPort`。域**懒开**且成功句柄只开一次（`apply` 是同步的，而 `open()` 是异步的），
 * 并挂一条 `ctx.effect` 清理：卸载时关掉句柄（句柄归调用方所有；不能 `void` 走掉——没关严会让下一份同名域撞 `already-open`）。
 * **失败不缓存**：`open()` 被拒是瞬态（域被别的持有者占着、装载竞态），缓存 rejected promise 等于"这个会话永远删不掉"——
 * 下一次读重新走 `open()`，成功才落下活句柄。
 */
export declare function createHostStorageManifest(ctx: Context): ManifestPort;
