/**
 * 宿主 `layout` 服务的窄桥：只做「切中央面板」这一件事，供会话内工具回执的直达入口使用。
 * 服务缺席、迟到或形状不符时安静退回（按钮按就绪态隐藏）；宿主 `selectPanel` 对未注册 key 抛错，
 * 这里吞掉并回 `false`，不把宿主异常带进渲染树。
 */
import type { ClientContextLike } from '../lib/context.js';
import { type ClientStore } from './value-store.js';
export interface PanelNavScene {
    /** 宿主 `layout.selectPanel` 可用：工具回执据此显示直达入口。 */
    readonly ready: ClientStore<boolean>;
    useReady(): boolean;
    /** 激活时绑定一次；`ctx.get` 立即命中或经 `ctx.inject` 等迟到服务。 */
    bind(ctx: ClientContextLike): void;
    /** 切到指定中央面板 key；服务缺席、形状不符或宿主抛错都安静回 `false`。 */
    selectPanel(panelId: string): boolean;
    reset(): void;
}
export declare function createPanelNavScene(): PanelNavScene;
