/**
 * 会话内 `dsd_purge` 工具回执卡（keyed slot `tool.call.toolview`，key = wire 工具名 `dsd_purge`）。
 * 这个槽位会整行替换宿主默认工具卡，所以必须自己覆盖准备 / 执行中 / 人工核对 / 逐条结果 / 失败 /
 * 未知回执全部形态，且任何字段异常都只回退到紧凑文本，绝不白屏。
 *
 * 直达回收站只改场景里的待导入码并请 `layout.selectPanel` 切中央面板；清单码必须由回收站自己向服务端
 * 重验，不凭这里的旧回执直接勾选。宿主 `layout` 缺席或抛错时隐藏按钮，保留复制清单码与手动导入提示。
 *
 * 诚实口径（宿主 `pipeline.ts` 取消不中断已起 body）：只有 `ABORTED_BEFORE_DISPATCH` / `TOOL_NOT_STARTED`
 * 能断言未开始；`ABORTED` / `interrupted` / `TOOL_OUTCOME_UNKNOWN` 都可能已删部分成员，必须让用户去回收站核对。
 * 同理逐条 `ok:false` 只说「未完成」，绝不说「未删除」——组内部分目录可能已不可逆删除且不回滚。
 */
import type { ReactElement } from 'react';
import type { Translate } from '../../lib/copy.js';
/** 宿主传给 toolview 的字段只声明实际用到的；`t` 由注册项 `inject` 注入。 */
export interface PurgeToolviewProps {
    readonly t?: Translate | undefined;
    readonly phase?: unknown;
    readonly block?: unknown;
}
export declare function PurgeToolview({ t, phase, block }: PurgeToolviewProps): ReactElement;
