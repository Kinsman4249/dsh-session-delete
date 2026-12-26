import type { DeleteDeps } from '../deps.js';
import type { Dispatch } from './dispatch.js';
interface Caller {
    readonly id: string;
    readonly session?: unknown;
}
interface Execution {
    readonly agent?: Caller;
    readonly callId: string;
    readonly signal: AbortSignal;
}
export interface ApprovalRequest extends Execution {
    readonly agent: Caller;
    readonly toolName: string;
    readonly reason: string;
    readonly displayReason: {
        en: string;
        zh: string;
    };
}
export interface ApprovalService {
    readonly config?: {
        readonly policy?: string;
    };
    overrideOf?(session: unknown): string | undefined;
    request(question: ApprovalRequest): Promise<unknown>;
}
export interface AgentTool {
    readonly name: string;
    readonly description: string;
    readonly host: 'independent';
    readonly parameters: Record<string, unknown>;
    readonly output: {
        schema: Record<string, unknown>;
        render(args: unknown, value: unknown): {
            type: 'text';
            text: string;
        }[];
    };
    execute(args: unknown, exec: Execution): Promise<unknown>;
}
export interface ToolRegistry {
    register(tool: AgentTool): () => void;
}
/** 工具与 UI 共用一次装配的 dispatcher。卸载同时撤回未决审批，旧定义即使被宿主缓存也不能再执行。 */
export declare function registerAgentTools(registry: ToolRegistry, approval: () => ApprovalService | undefined, deps: DeleteDeps, dispatch: Dispatch): (() => void) & {
    sync(): void;
};
export {};
