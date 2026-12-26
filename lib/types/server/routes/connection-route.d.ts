import type { Dispatch } from './dispatch.js';
/** 请求体字节上限：这条通道只收几个 id，1MiB 是"够用且不给自己开一条内存放大器"的量级。 */
export declare const JSON_BODY_MAX_BYTES: number;
/** 宿主 `connection.fetch.register` 的入参形状（只声明本适配器用到的成员）。 */
export interface ConnectionFetchRouteLike {
    readonly path: string;
    readonly methods: readonly ('GET' | 'HEAD' | 'POST')[];
    readonly requestBody: 'buffered' | 'streaming';
    readonly fetch: (request: Request) => Promise<Response>;
}
/** 宿主 `connection` 服务的窄镜像：只要求 exact Fetch 注册点。 */
export interface ConnectionFetchServiceLike {
    readonly fetch?: {
        register(route: ConnectionFetchRouteLike): () => Promise<void>;
    };
}
/** 注册全部段名 exact Fetch 路由，返回组合 disposer；`connection` 是硬依赖，`fetch.register` 缺席直接抛。
 *  静默返回空 disposer 会让插件「在但没有入口」。 */
export declare function registerConnectionRoutes(service: ConnectionFetchServiceLike, dispatch: Dispatch): () => Promise<void>;
