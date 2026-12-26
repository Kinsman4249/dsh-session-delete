/**
 * 回收站的详情读路：通用机制（`use-detail-reader.ts`）的薄实例——账本 = `trash-snapshot.ts` 的跨挂载账本
 * （键 = 条目 id），fetch = `deps.detail`；机制只住通用层一份。
 */
import type { TrashEntryWire } from '../../../shared/wire.js';
import type { SessionDeleteRemote, TrashDetailLike } from '../../api/remote.js';
import { type DetailReader } from './use-detail-reader.js';
type DetailDeps = Pick<SessionDeleteRemote, 'detail'>;
export interface TrashDetailReaderInput {
    readonly deps: DetailDeps;
    readonly subject: TrashEntryWire | null;
    readonly topLevel: boolean;
    readonly present: (entryId: string) => boolean;
    /** 主体换成还没读过的那一条时要不要自动补读；窄档给 false（方向键只移选中），显式读与意图预取另算。 */
    readonly autoRead?: boolean;
}
/** 对外形状就是通用那一台（主体键 `subject` = 清册行）：回收站实例不再抄一份字段清单。 */
export type TrashDetailReader = DetailReader<TrashEntryWire, TrashDetailLike>;
export declare function useTrashDetailReader(input: TrashDetailReaderInput): TrashDetailReader;
export {};
