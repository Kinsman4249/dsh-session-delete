/**
 * 浏览器半的**场景 seam**：各份跨槽位现场聚成一个实例。进程场景必须由注册面安装（未装即接线错，不懒建第二份账）；
 * 测试每例换新；各槽位经 `ClientSceneProvider` 读同一实例（宿主槽位是互不相邻的 React 树）。
 */
import { type ClientStore } from './state/value-store.js';
export { ClientSceneProvider, getDefaultClientScene, useClientScene } from './state/scene-context.js';
import { type ArchiveRevisionScene } from './state/archive-store.js';
import { type BatchSelectionScene } from './state/batch-selection-store.js';
import { type CapabilitiesScene } from './state/capabilities.js';
import { type DeleteActionScene } from './state/delete-action.js';
import { type HostRowsScene } from './state/host-rows.js';
import { type MainViewScene } from './state/main-view.js';
import { type PanelNavScene } from './state/panel-nav.js';
import { type TrashRevisionScene } from './state/trash-store.js';
import { type TrashSnapshotScene } from './state/trash-snapshot.js';
import { type UndoNoticeScene } from './state/undo-notices.js';
/** ui-settings 共享表单。条目身份交给 get，写入只提交操作和编辑时的版本。 */
export interface ConfigSnapshot {
    status: 'loading' | 'ready' | 'unavailable';
    revision: number | undefined;
    writable: boolean;
    value: unknown;
    base: unknown;
    user: unknown;
}
export type SettingsChange = {
    op: 'set';
    path: string[];
    value: number | string | boolean;
} | {
    op: 'unset';
    path: string[];
};
export interface ConfigForm {
    getSnapshot(): ConfigSnapshot;
    subscribe(listener: () => void): () => void;
    mutate(ops: readonly SettingsChange[], expectedRevision: number): Promise<boolean>;
}
export interface ConfigForms {
    get(entryId: string): ConfigForm;
    describe(): {
        getSnapshot(): {
            error: string | null;
        };
        subscribe(listener: () => void): () => void;
        ensure(): Promise<void>;
    };
}
type SearchTarget = () => (() => void) | null;
interface SearchBinding {
    readonly keys: readonly string[];
    readonly aria: string | undefined;
}
/** 会话内 `dsd_purge` 工具回执要求回收站核对的清单码；`token` 递增让重复点旧回执也能触发一轮新导入。 */
export interface PendingPurgeImport {
    readonly token: number;
    readonly code: string;
}
export interface ClientScene {
    readonly trashRevisions: TrashRevisionScene;
    readonly archiveRevisions: ArchiveRevisionScene;
    readonly snapshot: TrashSnapshotScene;
    readonly undo: UndoNoticeScene;
    readonly mainView: MainViewScene;
    /** 宿主 `layout` 窄桥：工具回执的「在回收站核对」入口按就绪态显隐并切面板。 */
    readonly panelNav: PanelNavScene;
    readonly hostRows: HostRowsScene;
    readonly batchSelection: BatchSelectionScene;
    readonly deleteAction: DeleteActionScene;
    /** 宿主能力（激活时探测一次；`undefined` = 未知）。 */
    readonly capabilities: CapabilitiesScene;
    readonly settings: ClientStore<ConfigForms | null>;
    readonly searchTarget: ClientStore<SearchTarget | null>;
    readonly searchBinding: ClientStore<SearchBinding | null>;
    /** 从会话内工具回执投递到回收站面板的待导入码（`null` = 没有待处理）。 */
    readonly pendingPurgeImport: ClientStore<PendingPurgeImport | null>;
    /** 场景收场：各份现场一起回初值（测试收场只调这一条）。 */
    reset(): void;
}
export declare function createClientScene(): ClientScene;
export declare function installClientScene(candidate?: ClientScene, options?: {
    readonly replace?: boolean;
}): ClientScene;
