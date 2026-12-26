import type { ReactElement } from 'react';
import { type Translate } from '../../lib/copy.js';
export interface ConfigSettingsProps {
    readonly agentMode?: boolean;
    readonly t?: Translate;
}
export declare function ConfigPane({ agentMode, t }: ConfigSettingsProps): ReactElement;
