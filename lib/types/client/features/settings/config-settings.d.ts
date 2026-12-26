import type { ReactElement } from 'react';
import { type Translate } from '../../lib/copy.js';
export interface ConfigSettingsProps {
    readonly agentMode?: boolean;
    readonly onAgentSaved?: () => void;
    readonly t?: Translate;
}
export declare function ConfigPane({ agentMode, onAgentSaved, t }: ConfigSettingsProps): ReactElement;
