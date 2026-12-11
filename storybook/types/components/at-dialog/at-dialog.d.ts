import { EventEmitter } from '../../stencil-public-runtime';
/**
 * Why a dialog closed.
 *
 * - `backdrop` — the user clicked outside the panel (requires `close_backdrop`).
 * - `esc` — the user pressed Escape (requires `close_esc`).
 * - `close` — the `<dialog>` closed itself without this component initiating it,
 *   e.g. a `<form method="dialog">` submit inside the slot.
 * - `programmatic` — the host called `closeDialog()` or `toggleDialog()`.
 */
export type AtDialogCloseReason = 'backdrop' | 'esc' | 'close' | 'programmatic';
/**
 * Why a dialog stayed open when the user tried to dismiss it.
 *
 * - `esc`: the user pressed Escape while `close_esc` is false or
 *   `has_unsaved_changes` is true.
 * - `backdrop`: the user clicked outside a modal dialog that does not close
 *   on it, or outside any dialog that would close but has unsaved changes.
 */
export type AtDialogCloseRefusedReason = 'esc' | 'backdrop';
/**
 * @category Overlays
 * @description A modal dialog component for displaying content that requires user interaction or attention. Features backdrop click handling, escape key support, and programmatic open/close control. Content is capped to the dialog less a 16px gutter on each side; a slotted `at-card` scrolls its body within that cap, so it needs no `max-h-*` or `overflow-y-auto` classes.
 *
 * @Event - atuiDialogChange: Emitted when dialog is opened/closed.
 * @Event - atuiDialogClose: Emitted once per close, carrying the reason the dialog closed.
 * @Event - atuiDialogCloseRefused: Emitted when the dialog stays open on Escape or a backdrop click, carrying the reason.
 *
 * @slot - Display content within the dialog
 *
 */
export declare class AtDialogComponent {
    el: HTMLAtDialogElement;
    /**
     * Role of the dialog element. Can be either 'dialog' or 'alertdialog'
     */
    role: 'dialog' | 'alertdialog';
    /**
     * Whether to show a backdrop behind the panel, prevents any interaction with background UI.
     */
    backdrop: boolean;
    /**
     * Will close the dialog if clicked
     */
    close_backdrop: boolean;
    /**
     * Whether pressing Escape dismisses the dialog. For a form holding unsaved
     * input, set `has_unsaved_changes` instead.
     */
    close_esc: boolean;
    /**
     * Set while the dialog holds input the user has not saved. Escape and a
     * click outside then leave the dialog open and emit
     * `atuiDialogCloseRefused`, where the host opens its discard confirm and
     * closes the dialog via `closeDialog()` if the user discards. The close
     * icon, Cancel and `closeDialog()` still close it.
     */
    has_unsaved_changes: boolean;
    /**
     * Data-id of an external element to use as the trigger. When provided, clicking the trigger will toggle the dialog.
     */
    trigger_id?: string;
    /**
     * Accessible name for the dialog. Leave unset when the slotted `at-card` or
     * `at-header` carries a title — that title is used as the name instead.
     */
    aria_label?: string;
    /**
     * Internal state to track if dialog is open
     */
    isOpen: boolean;
    private labelledById?;
    /**
     * Emits an event when the dialog is toggled, with `event.detail` being true if the dialog is now open.
     * Emitted exactly once per open and once per close, whichever path caused it.
     */
    atuiDialogChange: EventEmitter<boolean>;
    /**
     * Emits once each time the dialog closes, with `event.detail.reason` describing
     * which path closed it. Always accompanies an `atuiDialogChange(false)`.
     * Does not bubble, so a listener on an outer dialog never hears a nested
     * dialog close. Run a dialog's cleanup here, whatever the reason.
     */
    atuiDialogClose: EventEmitter<{
        reason: AtDialogCloseReason;
    }>;
    /**
     * Emits when the user tries to dismiss the dialog with Escape or a click
     * outside and it stays open, because of `has_unsaved_changes`, `close_esc`
     * or `close_backdrop`. `event.detail.reason` names the path. A host guarding
     * unsaved input opens its discard confirm here. Does not bubble, so an
     * outer dialog never hears a nested dialog refuse.
     */
    atuiDialogCloseRefused: EventEmitter<{
        reason: AtDialogCloseRefusedReason;
    }>;
    private get closesOnEsc();
    private get closesOnBackdrop();
    private dialogId;
    private dialog;
    private dialogWrapper;
    /**
     * A non-modal dialog (backdrop=false) opens via the plain `.show()` path, which renders a
     * real position:fixed element subject to ordinary ancestor positioning — unlike backdrop=true
     * (`.showModal()`), which promotes it to the top layer regardless of ancestors. Nested inside
     * at-sidebar-inset, that plain position:fixed would otherwise escape the content region the
     * same way at-side-panel's did (see at-side-panel.tsx's insideSidebarInset), floating over
     * the full viewport instead of staying confined. Computed live, not cached, so a reparent
     * after mount isn't stuck on a stale answer.
     */
    private get isContainedToSidebarInset();
    private triggerEls;
    private externalTriggerListeners;
    /**
     * Toggles the dialog modal between open and closed states
     * @returns Promise that resolves when the dialog state is toggled
     */
    toggleDialog(): Promise<void>;
    /**
     * Opens the dialog modal
     * @returns Promise that resolves when the dialog is opened
     */
    openDialog(): Promise<void>;
    /**
     * Closes the dialog modal
     * @returns Promise that resolves when the dialog is closed
     */
    closeDialog(): Promise<void>;
    /**
     * Names the dialog from the slotted card or header title, which modal-workflows
     * § 5.3 requires and only the host can supply. Resolved on open rather than
     * on load because the slotted card renders its title on its own schedule,
     * and a title bound to app state can change between openings.
     */
    private resolveLabelledBy;
    /**
     * The single path through which the dialog closes.
     *
     * Every caller routes through here, and `isOpen` is cleared *before*
     * `dialog.close()` runs, so the native `close` event — which the browser
     * queues as a task rather than dispatching synchronously — finds the dialog
     * already closed and returns without emitting again. That ordering is what
     * makes the exactly-once guarantee hold rather than depending on the event
     * being asynchronous.
     */
    private dismiss;
    /**
     * Getter method for the open state of the dialog
     * @returns The current open state of the dialog
     */
    getIsOpen(): Promise<boolean>;
    /**
     * The native `close` event. Reached only when something closed the `<dialog>`
     * without going through `dismiss()` — a `<form method="dialog">` submit in the
     * slot, say. Anything this component initiated has already cleared `isOpen`,
     * so `dismiss()` returns immediately and nothing is emitted twice.
     */
    private handleDialogClose;
    /**
     * Escape is handled here rather than left to the browser so the close carries
     * a reason and can be suppressed. `preventDefault()` runs on both branches:
     * without it the browser would close the dialog itself, which would either
     * bypass a refused Escape or report the close as `'close'`.
     *
     * An Escape that arrives already `defaultPrevented` was spent by an inner
     * layer (an open menu, tooltip or nested dialog) dismissing itself.
     */
    private handleKeyDown;
    /**
     * The browser's own Escape handling surfaces as `cancel` and can reach the
     * dialog without a keydown this component sees. Suppress it too, so
     * a refused Escape holds however it arrives.
     */
    private handleCancel;
    offClickHandler(event: any): void;
    componentDidLoad(): Promise<void>;
    disconnectedCallback(): void;
    private cleanupExternalTriggerListeners;
    private setupExternalTriggerListeners;
    render(): any;
}
