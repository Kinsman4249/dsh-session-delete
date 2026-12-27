import { agentScope } from '../services/verbs/agent-scope.js';
import { type Caller, type Execution } from './agent-contracts.js';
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
/** DSH `userQuestions` 的窄镜像：只声明确认卡需要的问/答形状，不把宿主类型带进插件。 */
export interface UserQuestionOption {
    readonly label: string;
    readonly description?: string;
}
export interface UserQuestion {
    readonly id: string;
    readonly question: string;
    readonly header?: string;
    readonly detail?: string;
    readonly options?: readonly UserQuestionOption[];
    readonly intent?: {
        readonly kind: 'approval';
        readonly approve: string;
        readonly reject: string;
        readonly subject?: {
            readonly name: string;
            readonly icon?: string;
        };
        readonly display?: {
            readonly question: {
                readonly en: string;
                readonly [locale: string]: string;
            };
            readonly detail?: {
                readonly en: string;
                readonly [locale: string]: string;
            };
            readonly approve?: {
                readonly en: string;
                readonly [locale: string]: string;
            };
        };
    };
}
export interface UserQuestionsService {
    ask(request: {
        readonly agent: unknown;
        readonly questions: readonly UserQuestion[];
        readonly signal?: AbortSignal;
        readonly timeoutMs?: number;
    }): Promise<unknown>;
}
export declare function approvalPolicy(service: ApprovalService, agent: Caller): string | undefined;
export declare function requireApproval(answer: unknown, policy: string | undefined): void;
export type ConfirmFallbackReason = 'scope-too-large' | 'confirm-unavailable' | 'confirm-timeout' | 'confirm-dismissed';
export type ConfirmPurgeOutcome = {
    readonly status: 'approved';
} | {
    readonly status: 'manual-required';
    readonly reason: ConfirmFallbackReason;
};
export declare function approvalLines(targets: Awaited<ReturnType<typeof agentScope>>['targets'], titles: boolean): string;
export interface BranchApprovalItem {
    readonly sessionId: string;
    readonly title: string;
}
export declare function branchApprovalLines(branches: ReadonlyMap<string, {
    readonly total: number;
    readonly items: readonly BranchApprovalItem[];
}>, titles: boolean): string;
type PurgeTargets = Awaited<ReturnType<typeof agentScope>>['targets'];
/** 固定格式的本地时间 + 明确 UTC 偏移：既避免 UTC 原始串产生时差误读，也不受系统 locale 差异影响。 */
export declare function formatLocalTime(ms: number): string;
export declare function confirmPurge(service: UserQuestionsService | undefined, agent: unknown, targets: PurgeTargets, signal: AbortSignal): Promise<ConfirmPurgeOutcome>;
export {};
