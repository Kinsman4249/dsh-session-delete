/**
 * 轻量下拉菜单（排序与对话显示模式共用）：触发钮 + `role="menu"` 选项列表。
 * 选中项带 `menuitemradio` / `aria-checked`；Escape 或点外面收起，焦点回到触发钮。
 */
import { type ReactElement, type ReactNode } from 'react';
export interface PopupMenuOption {
    readonly value: string;
    readonly label: string;
    readonly selected: boolean;
    readonly onSelect: () => void;
}
export interface PopupMenuProps {
    readonly menuLabel: string;
    readonly options: readonly PopupMenuOption[];
    readonly className?: string | undefined;
    readonly ariaLabel?: string | undefined;
    readonly title?: string | undefined;
    readonly disabled?: boolean | undefined;
    readonly align?: 'start' | 'end' | undefined;
    readonly children: ReactNode;
}
export declare function PopupMenu({ menuLabel, options, className, ariaLabel, title, disabled, align, children, }: PopupMenuProps): ReactElement;
