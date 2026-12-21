export type AtTooltipPosition = 'top' | 'bottom' | 'left' | 'right';
export type AtTooltipAlign = 'start' | 'end' | 'center';
export type AtTooltipPopoverMode = 'auto' | 'manual';
/**
 * @category Overlays
 * @description **A tooltip popover component that displays contextual information when hovering over or focusing on an element.**
 *
 * The tooltip closes when its trigger moves, including on a scroll, and follows only when the popover or dialog holding the trigger moves.
 *
 * @slot tooltip-trigger - Shows the tooltip when hovered (only used when trigger_id is not provided)
 * @slot default - Content to go inside the tooltip
 */
export declare class AtTooltip {
    /**
     * Position of opened tooltip element relative to the trigger element.
     */
    position: AtTooltipPosition;
    /**
     * Alignment of opened tooltip element relative to trigger element.
     */
    align: AtTooltipAlign;
    /**
     * Prevent opening tooltip
     */
    disabled: boolean;
    /**
     * Maximum width constraint for the tooltip in pixels. Defaults to 200px for readability.
     */
    width?: string;
    /**
     * Offset in pixels from the edge of the trigger element
     */
    offset?: number;
    /**
     * Delay before showing and hiding the tooltip when interacting with the trigger element.
     */
    delay?: number;
    /**
     * Target an external element to use as the trigger. When provided, hovering or focusing an element with a matching data-tooltip attribute value shows the tooltip.
     * */
    trigger_id?: string;
    /**
     * The popover type the tooltip opens as. With 'auto', any click outside the tooltip closes it, including a click on its own trigger. Use 'manual' for a tooltip that must stay open through a click on its trigger, e.g. one that changes to "Copied". A 'manual' tooltip doesn't close on Escape.
     */
    popover_mode: AtTooltipPopoverMode;
    handleTriggerIdChange(): void;
    disabledChanged(newValue: boolean): Promise<void>;
    isOpen: boolean;
    el: HTMLElement;
    triggerEl: HTMLElement;
    tooltipEl: HTMLElement;
    private triggerEls;
    private cleanupAutoUpdate?;
    private popoverId;
    private showTimeout?;
    private hideTimeout?;
    private updatePosition;
    /**
     * Opens the tooltip.
     */
    openTooltip(): Promise<void>;
    /**
     * Closes the tooltip.
     */
    closeTooltip(): Promise<void>;
    /**
     * Capture phase on the document so an open tooltip spends the Escape
     * before an enclosing dialog or side panel sees it: `preventDefault()` is
     * what tells those layers to stay open.
     */
    closeOnEscape(event: KeyboardEvent): void;
    private describedTriggerEl?;
    private syncSlottedTriggerDescription;
    private clearSlottedTriggerDescription;
    private hasLoaded;
    private bindTriggers;
    componentDidLoad(): Promise<void>;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private clearPendingTimers;
    private externalTriggerListeners;
    private cleanupExternalTriggerListeners;
    private popoverListenerTimeout?;
    private listenedTooltipEl?;
    private handlePopoverToggle;
    private setupPopoverEventListeners;
    private setupExternalTriggerListeners;
    private showHandler;
    private hideHandler;
    private setupFloatingUI;
    private cleanupFloatingUI;
    private updateFloatingPosition;
    private getFloatingUIPlacement;
    render(): any;
}
