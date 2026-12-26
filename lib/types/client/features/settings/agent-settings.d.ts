import { type ReactElement } from 'react';
import { type AgentPermissions } from '../../../shared/wire.js';
import type { Translate } from '../../lib/copy.js';
interface Props {
    readonly value: AgentPermissions;
    readonly saving: boolean;
    readonly onChange: <K extends keyof AgentPermissions>(key: K, next: AgentPermissions[K], unset?: boolean) => void;
    readonly stale: ReadonlySet<keyof AgentPermissions>;
    readonly revision: number;
    readonly inherited: {
        [K in keyof AgentPermissions]?: AgentPermissions[K] | undefined;
    };
    readonly user: Record<string, unknown>;
    readonly t: Translate;
}
export declare function AgentSettings({ value, saving, onChange, t, user, inherited, revision, stale }: Props): ReactElement;
export {};
