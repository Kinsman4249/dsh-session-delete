import type { ReactElement } from 'react';
import type { Translate } from '../../lib/copy.js';
/** 输入框 ref 的可写形态：面板要能读它来聚焦，也要让 React 在挂载/卸载时写它。 */
export interface SearchInputRef {
    current: HTMLInputElement | null;
}
export interface SearchBoxProps {
    readonly query: string;
    readonly onQuery: (next: string) => void;
    readonly inputRef: SearchInputRef;
    readonly t: Translate;
}
export declare function SearchBox({ query, onQuery, inputRef, t }: SearchBoxProps): ReactElement;
