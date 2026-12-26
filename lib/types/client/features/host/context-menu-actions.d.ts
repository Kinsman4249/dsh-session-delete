import type { ClientContextLike } from '../../lib/context.js';
import type { Translate } from '../../lib/copy.js';
import { type SessionsStateLike } from './session-live.js';
interface MenuTarget {
    readonly sessionId: string;
    readonly displayTitle: string;
}
export interface MenuActionLike {
    id: string;
    label: string;
    disabled?: boolean;
    icon?: {
        key: string;
    };
    danger?: boolean;
    separatorBefore?: boolean;
    afterContent?: boolean;
    run: () => void | Promise<void>;
}
export interface ObservableSnapshotLike<T> {
    getSnapshot(): T;
    subscribe(listener: () => void): () => void;
}
export interface SessionsServiceLike {
    list?: ObservableSnapshotLike<SessionsStateLike>;
}
export interface MenuContributionLike {
    id: string;
    target: 'session';
    order: number;
    observe?: (target: MenuTarget) => readonly ObservableSnapshotLike<unknown>[];
    resolve: (target: MenuTarget) => readonly MenuActionLike[];
}
export interface ContextMenusLike {
    register(contribution: MenuContributionLike): () => void;
}
export declare const ICON_BATCH = "xrn1997.session-delete.batch-select";
export declare const ICON_DELETE = "xrn1997.session-delete.delete";
/** 造 0.2.2+ 的会话菜单贡献：order 700 落在内置 Archive(600) 之后，两行都是 `afterContent`。 */
export declare function createSessionMenuContribution(t: Translate, sessionList?: ObservableSnapshotLike<SessionsStateLike>): MenuContributionLike;
export declare function installSessionMenus(client: ClientContextLike, t: Translate): void;
export {};
