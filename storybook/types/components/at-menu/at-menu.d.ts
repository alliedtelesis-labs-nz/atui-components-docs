import { EventEmitter } from '../../stencil-public-runtime';
/**
 * @category Overlays
 * @description A popover menu component for displaying action lists when via click or hover on a trigger element.
 *
 * @slot menu-trigger - Trigger element for the menu (only used when trigger_id is not provided)
 * @slot default - Content to display inside the menu
 */
export type AtPosition = 'top' | 'bottom' | 'left' | 'right';
export type AtAlign = 'start' | 'end';
export type AtOpenOn = 'hover' | 'click';
export type AtAriaRole = 'menu' | 'listbox' | 'presentation';
export declare class AtMenu {
    /**
     * Menu's x offset from edge in pixels. Only applied for origin_x = 'start' | 'end'
     */
    offset_x: number;
    /**
     * Menu's y offset from edge in pixels. Only applied for origin_y = 'top' | 'bottom'
     */
    offset_y: number;
    /**
     * Position of opened menu element relative to the trigger element.
     */
    position: AtPosition;
    /**
     * Alignment of opened menu element relative to trigger element.
     */
    align: AtAlign;
    /**
     * String representing the 'width' style of the menu element ('NUMpx').
     * To fit menu to content use width="fit-content" - Avoid width='auto' or 'inherit' as this will result in 100% width.
     */
    width?: string;
    /**
     * Maximum CSS height for menu (e.g., '300px', '50vh').
     * When provided, menu's max-height will be the minimum of the available viewport space and this value.
     */
    max_height?: string;
    /**
     * Prevent closing of menu when options are selected. Used for multi-selection controls.
     */
    autoclose: boolean;
    /**
     * Event type that triggers the menu open state. Click or Hover. A click menu follows its trigger on a scroll and closes when the page moves the trigger any other way. A hover menu closes whenever its trigger moves, including on a scroll.
     */
    trigger: AtOpenOn;
    /**
     * Close the menu when the user clicks within the menu panel. Default for single selection menus.
     */
    role: AtAriaRole;
    /**
     * Prevent opening menu
     */
    disabled: boolean;
    /**
     * Keep the menu open while the user interacts with the rest of the page. A persistent menu ignores outside clicks, focus leaving and item clicks, and opens or closes only from its trigger or the open/close/toggle methods. It follows its trigger when the trigger moves, where other menus close. It never takes focus when opened. Escape still closes it when focus is on the trigger or inside the panel.
     */
    is_persistent: boolean;
    /**
     * Target an external element to use as the trigger. When provided, clicking an element wia matching data-menu attribute value will toggle the side panel.     */
    trigger_id?: string;
    handleTriggerIdChange(): void;
    disabledChanged(newValue: boolean): void;
    isOpen: boolean;
    triggerEl: HTMLElement;
    menuEl: HTMLElement;
    private triggerEls;
    private popoverId;
    private cleanupAutoUpdate?;
    private updatePosition;
    el: HTMLElement;
    /**
     * Toggles the dropdown menu's open state.
     */
    toggleMenu(): Promise<void>;
    /**
     * Opens the dropdown menu.
     */
    openMenu(): Promise<void>;
    /**
     * Closes the dropdown menu.
     */
    closeMenu(): Promise<void>;
    private updateAriaExpanded;
    private popupTriggerEl?;
    private syncSlottedTriggerAria;
    private clearSlottedTriggerAria;
    private static readonly FOCUSABLE_SELECTOR;
    private focusIntoMenu;
    private returnFocusToTrigger;
    /**
     * Return the current menu open state
     */
    getIsOpen(): Promise<boolean>;
    /**
     * Emits an event containing the open menu state.
     */
    atuiMenuStateChange: EventEmitter<boolean>;
    private timedOutCloser;
    private hasLoaded;
    private bindTriggers;
    componentDidLoad(): Promise<void>;
    private pointerDownInside;
    /**
     * True when the target sits within this menu's panel or one of its
     * triggers. A nested menu (e.g. an at-select dropdown) renders its popover
     * inside this menu's panel, so its content is covered by menuEl.contains.
     */
    private isInsideMenuOrTrigger;
    private pointerDownHandler;
    private outsideClickHandler;
    private outsideKeydownHandler;
    private outsideFocusinHandler;
    private addOutsideListeners;
    private removeOutsideListeners;
    private addFocusinListener;
    private removeFocusinListener;
    private setupPopoverEventListeners;
    private setupExternalTriggerListeners;
    disconnectedCallback(): void;
    private externalTriggerListeners;
    private cleanupExternalTriggerListeners;
    private mouseEnterHandler;
    private mouseLeaveHandler;
    /** Follows the trigger on every animation frame, so it runs only while the menu is open. */
    private setupFloatingUI;
    private cleanupFloatingUI;
    private updateFloatingPosition;
    private getFloatingUIPlacement;
    render(): any;
}
