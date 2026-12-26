/**
 * 观测**面板自己那一块**的宽度：侧栏折叠/展开、拖动分栏都改它而 window 不动，所以不听 `window.resize`。
 * 断点与阅读列都量各自的 border-box。
 * 首帧读一次、之后跟 RO；读到 0 就是窄档 ⇒ **窄档是默认、宽档要被证明**；RO 缺席时停在窄档。
 */
import { type RefObject } from 'react';
export declare function usePanelWidth(ref: RefObject<HTMLElement | null>): number;
