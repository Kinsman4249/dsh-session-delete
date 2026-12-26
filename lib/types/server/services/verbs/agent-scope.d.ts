/** Agent 写授权只限定本批的可操作范围，组语义与实际写入仍由原有动词负责。 */
import type { DeleteDeps } from '../../deps.js';
import type { HostIdentityPort, SubagentMember } from '../../adapters/ports/host-port.js';
/** 只承载可交给模型的拒绝原因，不拼接宿主异常。 */
export declare class AgentScopeError extends Error {
}
type Operation = 'preview' | 'trash' | 'restore' | 'purge';
interface Target extends SubagentMember {
    readonly title: string;
    readonly entryId?: string;
}
export interface AgentCall {
    readonly action: Operation;
    readonly caller: string;
    readonly workspace: string;
    readonly ids: readonly string[];
    readonly signal: AbortSignal;
}
/** 解析 Agent 授权用的工作区：优先直查账本，未归账时仅沿 `origin === 'subagent'` 的 `parentSession`
 *  链回溯到已归账祖先（防环）。普通未归账会话、缺失祖先或环一律回 `undefined`（fail-closed）。 */
export declare function resolveAgentWorkspace(host: Pick<HostIdentityPort, 'workspaceOf' | 'subagentParentOf'>, sessionId: string): Promise<string | undefined>;
/** 审批前只读索引。进入写队列后先对账，复核用的清册与后代闭包直接交给写动词，不让二次查询扩大范围。 */
export declare function agentScope(deps: DeleteDeps, call: AgentCall, executing: boolean): Promise<{
    targets: {
        id: string;
        members: Target[];
    }[];
    scoped: {
        ledger: import("../trash/ledger.js").TrashLedger;
        host: {
            batchSessionSnapshot: () => Promise<{
                readonly status: "cache-missing";
            }>;
            subagentMembersOf: () => Promise<{
                readonly available: true;
                readonly value: Record<string, readonly SubagentMember[]>;
            }>;
            projectDirOf: (id: string) => Promise<string | undefined>;
            workspaceOf(sessionId: string): Promise<string | undefined>;
            subagentParentOf(sessionId: string): Promise<string | undefined>;
            workspaceExists(workspaceId: string): Promise<boolean>;
            projectOrder(): Promise<readonly string[]>;
            titleOf(sessionId: string): Promise<string>;
            labelOf(sessionId: string): Promise<string>;
            isLive(sessionId: string): Promise<boolean>;
            isArchived(sessionId: string): Promise<boolean>;
            archivedSessionIds(): Promise<readonly string[]>;
            workspaceSessionIds(): Promise<readonly string[]>;
            unarchive(sessionId: string): Promise<void>;
            detach(sessionId: string, workspaceId: string): Promise<void>;
            attach(sessionId: string, workspaceId: string, when?: "if-unassigned"): Promise<void>;
            archive(sessionId: string): Promise<void>;
            listSessions(): Promise<import("../../adapters/ports/host-corpus-port.js").CorpusRead<readonly import("../../adapters/ports/host-identity-port.js").SessionIdentity[]>>;
            cachedSessionRows(ids: readonly string[] | undefined, policy: import("../../adapters/ports/host-corpus-port.js").CachedSessionRowsPolicy): Promise<import("../../adapters/ports/host-corpus-port.js").CachedSessionRowsRead>;
            titleSnapshots(ids: readonly string[]): Promise<import("../../adapters/ports/host-corpus-port.js").CorpusRead<ReadonlyMap<string, string>>>;
            sessionActivity(): Promise<import("../../adapters/ports/host-corpus-port.js").CorpusRead<ReadonlyMap<string, number>>>;
            persistedSizes(): Promise<import("../../adapters/ports/host-corpus-port.js").CorpusRead<ReadonlyMap<string, number | undefined>>>;
            persistenceMounted(): boolean;
            readSession(sessionId: string): Promise<import("../../adapters/ports/host-corpus-port.js").CorpusLogRead>;
            projectionCacheIds(): Promise<import("../../adapters/ports/host-corpus-port.js").CorpusRead<readonly string[]>>;
            coldFillProjectionRow(sessionId: string): Promise<import("../../adapters/ports/host-projection-port.js").ColdFillResult>;
            warmAvailable(): Promise<boolean>;
            dropProjectionCache(sessionIds: readonly string[]): Promise<import("../../adapters/ports/host-projection-port.js").ProjectionCacheDropResult>;
        };
        fs: import("../../adapters/ports/fs-port.js").CoreFsPort & Pick<import("../../adapters/ports/fs-port.js").FsPort, "removeDir" | "removeFile">;
        home: string;
        presence: import("../../adapters/ports/presence-port.js").PresenceCapability;
        config: import("../../config.js").SessionDeleteConfig;
        searchScan: import("../../adapters/ports/search-port.js").SearchScanPort;
        now(): number;
        attachments: import("../../adapters/ports/attachments-port.js").AttachmentsPort;
    };
}>;
export {};
