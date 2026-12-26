import { type Translate } from '../../lib/copy.js';
/** 显示名顺序走 preferredNameOf。 */
export declare function rowName(row: {
    readonly label?: string | undefined;
    readonly title: string;
}, t: Translate): string;
interface SubagentChild {
    readonly id: string;
    readonly name: string;
    readonly sizeBytes: number | undefined;
    /** 回收站用移入时间，归档用最后活动时间。 */
    readonly at: number | undefined;
}
export interface SubagentList {
    readonly rows: readonly SubagentChild[];
    /** 列表被截断时由后端提供总数。大小合计也取后端读数，避免漏算未列出的子会话。 */
    readonly total: number | undefined;
    readonly totalSizeBytes: number | undefined;
    readonly sizeAbsentText?: string;
    readonly note: string;
}
interface SubagentSectionProps {
    readonly list: SubagentList;
    readonly parentTitle: string;
    readonly onOpenChild: (id: string) => void;
    readonly onPrefetchChild: ((id: string) => void) | undefined;
    readonly t: Translate;
}
export declare function SubagentSection({ list, parentTitle, onOpenChild, onPrefetchChild, t }: SubagentSectionProps): import("react").JSX.Element;
export {};
