/**
 * 写入进度行（忙碌面的进度行）：认领到的 k/N · 步骤 · 已用秒数，认领不上只说排队中。
 * `null` 脸什么都不渲染——按钮上的 `busyLabel` 已兜底忙碌感。秒数在本组件内每秒自己刷新，不靠父组件重渲染。
 *
 * 那句行文由四段拼成（口径裁定）：动作句、计数、步骤、秒数各住一枚文案键，k/N 与步骤逐拍变、秒数逐秒变——
 * 整句一个键会让任一段变化都重写整句模板，也让「已用秒数」没法单独活着。语序与「 · 」分隔在两种语言下同形。
 */
import { type ReactElement } from 'react';
import type { Translate } from '../../lib/copy.js';
import type { WriteProgressFace } from './use-write-progress.js';
/** 进度行本体：`role="status"` 就是那条 `aria-live`（遥测小读的翻转不该抢焦点）。
 *  `announce=false` 用于已经处在另一个 live region（撤销横幅的 `role=alert`）里的场景：整行只做视觉，
 *  否则每个 tick 都会以 assertive 打断读屏用户。 */
export declare function WriteProgressLine({ face, t, announce, }: {
    face: WriteProgressFace | null;
    t: Translate;
    announce?: boolean;
}): ReactElement | null;
