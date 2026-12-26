import type { DeleteDeps } from '../deps.js';
import type { AgentDispatcher } from './dispatch.js';
import { type ApprovalService, type UserQuestionsService } from './agent-approval.js';
import { type ToolRegistry } from './agent-contracts.js';
export type { AgentTool, Caller, Execution, ToolRegistry } from './agent-contracts.js';
export type { ApprovalRequest, ApprovalService, UserQuestion, UserQuestionOption, UserQuestionsService, } from './agent-approval.js';
/** 工具与 UI 共用一次装配的 dispatcher。卸载同时撤回未决审批，旧定义即使被宿主缓存也不能再执行。 */
export declare function registerAgentTools(registry: ToolRegistry, approval: () => ApprovalService | undefined, deps: DeleteDeps, dispatch: AgentDispatcher, questions: () => UserQuestionsService | undefined): (() => void) & {
    sync(): void;
    hasPurge(): boolean;
};
