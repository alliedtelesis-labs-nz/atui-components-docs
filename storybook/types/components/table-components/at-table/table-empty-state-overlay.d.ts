import { INoRowsOverlayComp, INoRowsOverlayParams } from 'ag-grid-community';
import { AtITableEmptyState } from '../../../models/searchTableModel';
export interface AtTableEmptyStateOverlayParams extends INoRowsOverlayParams, AtITableEmptyState {
    onHeightChange: (height: number) => void;
    onAttachedChange: (isAttached: boolean) => void;
}
export declare class AtTableEmptyStateOverlay implements INoRowsOverlayComp {
    private el;
    private placeholder;
    private actionButton?;
    private onAction?;
    private resizeObserver;
    private onAttachedChange;
    init(params: AtTableEmptyStateOverlayParams): void;
    getGui(): HTMLElement;
    refresh(params: AtTableEmptyStateOverlayParams): void;
    destroy(): void;
    private applyEmptyState;
    /**
     * at-placeholder renders without shadow DOM, so a child appended after it
     * upgrades never reaches its `actions` slot. The button goes in before the
     * placeholder is attached, and a change in whether there is an action
     * swaps in a new placeholder.
     */
    private replacePlaceholder;
}
