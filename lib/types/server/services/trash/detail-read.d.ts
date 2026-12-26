import { type DetailDeps, type DetailLimits, type TrashDetail } from './detail-blocks.js';
export declare function readTrashDetail(deps: DetailDeps, limits?: DetailLimits): (entryId: string, before?: number) => Promise<TrashDetail>;
