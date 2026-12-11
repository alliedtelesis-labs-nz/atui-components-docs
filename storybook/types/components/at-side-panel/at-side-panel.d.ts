import { EventEmitter } from '../../stencil-public-runtime';
export type AtSidePanelDirection = 'left' | 'right';
export type AtSidePanelSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AtSidePanelPosition = 'absolute' | 'fixed';
/**
 * Why a side panel stayed open when the user tried to dismiss it.
 *
 * - `esc`: the user pressed Escape while `close_esc` is false or
 *   `has_unsaved_changes` is true.
 * - `backdrop`: the user clicked outside a modal panel that does not close
 *   on it, or outside any panel that would close but has unsaved changes.
 */
export type AtSidePanelCloseRefusedReason = 'esc' | 'backdrop';
/**
 * @category Overlays
 * @description A sliding side panel component for displaying secondary content or forms. Features customizable positioning, backdrop, and animation options.
 *
 * @slot - Display content within the dialog
 * @slot title - Replaces the generated title block in the header
 * @slot actions - Header controls, placed before the close button
 * @slot footer - An action row below the content. It carries the header's
 * surface treatment and sits directly under short content, sticking to the
 * bottom edge only once the panel scrolls. The slot spans the full row width;
 * arranging the actions inside it is left to the consumer.
 *
 * @dependency at-button
 */
export declare class AtSidePanelComponent {
    el: HTMLAtSidePanelElement;
    /**
     * Size of the size panel
     */
    size: AtSidePanelSize;
    /**
     * Title displayed in the side panel
     */
    panel_title: string;
    /**
     * Subtitle displayed in the side panel
     */
    panel_subtitle: string;
    /**
     *  Position of the side panel
     */
    origin: AtSidePanelDirection;
    /**
     * Enables scroll overflow on the sidepanel container
     */
    has_scrollbar: boolean;
    /**
     * Apply or remove padding from the panel content area. Remove it when the
     * slotted content owns its own spacing -- a peek view rendering a page
     * summary usually pads at the page component, and would otherwise be
     * indented twice.
     */
    padding?: boolean;
    /**
     * Displays a close button if set
     */
    has_close_button: boolean;
    /**
     * Whether the panel overlays the viewport ('fixed', the default) or is
     * positioned relative to its nearest positioned ancestor ('absolute') —
     * e.g. to stay confined to at-sidebar-inset's content region instead of
     * covering the full viewport. An 'absolute' panel always opens
     * non-modally, so with `backdrop` its dim covers only that ancestor and
     * keyboard focus is not trapped inside the panel.
     */
    position: AtSidePanelPosition;
    /**
     * Whether to show a backdrop behind the panel, prevents any interaction with background UI.
     */
    backdrop: boolean;
    /**
     * Will close the sidepanel if clicked
     */
    close_backdrop: boolean;
    /**
     * Whether pressing Escape dismisses the side panel. For a form holding
     * unsaved input, set `has_unsaved_changes` instead. The close button is
     * unaffected.
     */
    close_esc: boolean;
    /**
     * Set while the panel holds input the user has not saved. Escape and a
     * click outside then leave the panel open and emit
     * `atuiSidepanelCloseRefused`, where the host opens its discard confirm and
     * closes the panel via `closeSidePanel()` if the user discards. The close
     * button, Cancel and `closeSidePanel()` still close it.
     */
    has_unsaved_changes: boolean;
    /**
     * Target an external element to use as the trigger. When provided, clicking an element wia matching data-sidepanel attribute value will toggle the side panel.
     */
    trigger_id?: string;
    /**
     * Accessible name for the panel. Leave unset when `panel_title` or the
     * `title` slot carries a title; that title is used as the name instead.
     */
    aria_label?: string;
    isExpanded: boolean;
    private labelledById?;
    private translations;
    isOpen: boolean;
    hasFooter: boolean;
    /**
     * Emits an event when the side panel is toggled, with `event.detail` being true if the panel is now open
     */
    atuiSidepanelChange: EventEmitter;
    /**
     * Emits when the user tries to dismiss the panel with Escape or a click
     * outside and it stays open, because of `has_unsaved_changes`, `close_esc`
     * or `close_backdrop`. `event.detail.reason` names the path. A host guarding
     * unsaved input opens its discard confirm here. Does not bubble, so an
     * outer panel never hears a nested overlay refuse.
     */
    atuiSidepanelCloseRefused: EventEmitter<{
        reason: AtSidePanelCloseRefusedReason;
    }>;
    private get closesOnEsc();
    private get closesOnBackdrop();
    private sidePanelWrapper;
    private footerObserver;
    private panelDialog;
    private headerEl;
    private railEls;
    private providerEl;
    private confineObserver?;
    private confinementMutationObserver?;
    private railMutationObserver?;
    private hasLoaded;
    private resolveLoaded;
    /**
     * Settles once the first render has created the dialog. The
     * custom-elements build that the framework wrappers use runs a @Method()
     * as soon as it is called, even before that render, so the methods that
     * act on the dialog wait on this while `hasLoaded` is false.
     */
    private loaded;
    private panelId;
    private triggerEls;
    private externalTriggerListeners;
    /**
     * Toggles the side panel between open and closed states
     * @returns Promise that resolves when the panel state is toggled
     */
    toggleSidePanel(): Promise<void>;
    /**
     * Opens the side panel
     * @returns Promise that resolves when the panel is opened
     */
    openSidePanel(): Promise<void>;
    /**
     * Closes the side panel
     * @returns Promise that resolves when the panel is closed
     */
    closeSidePanel(): Promise<void>;
    private resolveLabelledBy;
    /**
     * Getter method for the open state of the side panel
     * @returns The current open state of the side panel
     */
    getIsOpen(): Promise<boolean>;
    private handleClose;
    private handleDialogClose;
    /**
     * `preventDefault()` runs whether or not the panel closes, so the browser
     * never closes a modal panel on an Escape it refuses. An Escape that
     * arrives already `defaultPrevented` was spent by an inner layer (an open
     * menu, tooltip or dialog) dismissing itself.
     */
    private handleKeyDown;
    /**
     * The browser's own Escape handling on a modal panel surfaces as `cancel`
     * and can arrive without a keydown this component sees.
     */
    private handleCancel;
    offClickHandler(event: any): void;
    componentWillLoad(): void;
    componentDidLoad(): Promise<void>;
    private observeFooter;
    private attachExternalTriggers;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private get needsConfinement();
    /**
     * The footer drives layout (the content stops stretching once there is a
     * footer to sit under it), and `:has()` cannot see the slot reliably once
     * Stencil has relocated slotted nodes - so the state is resolved here.
     */
    private syncHasFooter;
    /**
     * Only called for position:fixed panels nested in at-sidebar-inset (see
     * the componentDidLoad guard) — those stay true viewport overlays (an
     * absolute-positioned descendant of a scrolling ancestor scrolls away
     * with it, which is exactly what used to break here) and so can't rely
     * on CSS containment to avoid at-header and whichever at-sidebar rail
     * shares their origin side. A position:absolute panel doesn't need any
     * of this: its containing block (at-sidebar-inset) is already laid out
     * below the header and beside the rail by ordinary flex layout. So this
     * measures those elements directly and exposes the offsets as custom
     * properties for the CSS to consume only for the fixed case.
     *
     * ResizeObserver, not a one-time measurement: at-header's height is
     * fairly static, but the at-sidebar rail's width isn't — it changes on
     * collapse/expand today, and will change on drag once at-sidebar panels
     * are user-resizable (planned). Observing the actual rendered box means
     * this stays correct either way without new code when that lands.
     */
    private setupConfinement;
    private teardownConfinement;
    private watchProviderRails;
    private findRails;
    private syncRails;
    /**
     * The convention is to author at-sidebar-inset before a right-side
     * at-sidebar rail in the DOM (see at-sidebar-provider.scss), so this
     * panel's own componentDidLoad can easily run before the rail has
     * connected — a single lookup here would then miss it permanently, the
     * same class of registration-order race at-sidebar-trigger's remote
     * resolution and at-sidebar's scanForTriggers both retry for. Keep
     * watching for whichever of at-header/the rail hasn't shown up yet,
     * rather than giving up after one attempt.
     */
    private resolveConfinementTargets;
    private updateConfinementOffsets;
    private measureRailOffset;
    private cleanupExternalTriggerListeners;
    private setupExternalTriggerListeners;
    render(): any;
}
