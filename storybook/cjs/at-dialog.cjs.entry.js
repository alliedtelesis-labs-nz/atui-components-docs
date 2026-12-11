'use strict';

var index = require('./index-BKYJP74Y.js');
var stackedDialog = require('./stacked-dialog-l5_mhtbZ.js');

const atDialogCss = () => `@keyframes fadeIn{from{opacity:0}to{opacity:1}}.fade-in.sc-at-dialog{animation:fadeIn 0.2s ease-in}@keyframes fadeOut{from{opacity:1}to{opacity:0}}.fade-out.sc-at-dialog{animation:fadeOut 0.2s ease-out forwards}@keyframes fadeInBackdrop{from{background-color:rgba(0, 0, 0, 0)}to{background-color:var(--token-surface-backdrop, rgba(0, 0, 0, 0.1))}}@keyframes animInUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes animOut{from{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(0.95)}}dialog.backdrop.sc-at-dialog::backdrop{margin:0;inset:0;background:var(--token-surface-backdrop, rgba(0, 0, 0, 0.1));animation:fadeInBackdrop 0.3s ease forwards;transition:opacity var(--token-transition-time) ease-in-out allow-discrete}dialog.backdrop.sc-at-dialog::backdrop{z-index:var(--z-backdrop, 1000)}.sc-at-dialog-h{display:contents}.sc-at-dialog-h dialog.sc-at-dialog{position:fixed;inset:0;margin:0;display:none;align-items:center;justify-content:center;min-width:100dvw;min-height:100dvh;width:100dvw;height:100dvh;overflow:hidden;container-type:size;border:0;padding:0;background:transparent;z-index:var(--token-z-index-modal);transform-origin:center;opacity:0;transition:translate 0.15s ease, scale 0.15s ease, opacity 0.15s ease, display 0.15s allow-discrete}.sc-at-dialog-h dialog.contained.sc-at-dialog{position:absolute;min-width:100%;min-height:100%;width:100%;height:100%}.sc-at-dialog-h dialog[open].sc-at-dialog{display:flex;translate:0 0;scale:1;opacity:1;transition:translate 0.15s ease, scale 0.15s ease, opacity 0.15s ease, display 0.15s allow-discrete}@starting-style{.sc-at-dialog-h dialog[open]{opacity:0}}.sc-at-dialog-h dialog.sc-at-dialog:not([open]){opacity:0;pointer-events:none}.sc-at-dialog-h dialog.sc-at-dialog [data-name=content].sc-at-dialog{--at-dialog-max-height:calc(100cqh - 32px);--at-dialog-max-width:calc(100cqw - 32px);--at-card-content-overflow:auto;max-width:var(--at-dialog-max-width);max-height:var(--at-dialog-max-height);border-radius:var(--token-card-radius);box-shadow:var(--token-shadow-lg)}`;

const AtDialogComponent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atuiDialogChange = index.createEvent(this, "atuiDialogChange", 7);
        this.atuiDialogClose = index.createEvent(this, "atuiDialogClose", 3);
        this.atuiDialogCloseRefused = index.createEvent(this, "atuiDialogCloseRefused", 3);
    }
    get el() { return index.getElement(this); }
    /**
     * Role of the dialog element. Can be either 'dialog' or 'alertdialog'
     */
    role = 'dialog';
    /**
     * Whether to show a backdrop behind the panel, prevents any interaction with background UI.
     */
    backdrop = true;
    /**
     * Will close the dialog if clicked
     */
    close_backdrop = false;
    /**
     * Whether pressing Escape dismisses the dialog. For a form holding unsaved
     * input, set `has_unsaved_changes` instead.
     */
    close_esc = true;
    /**
     * Set while the dialog holds input the user has not saved. Escape and a
     * click outside then leave the dialog open and emit
     * `atuiDialogCloseRefused`, where the host opens its discard confirm and
     * closes the dialog via `closeDialog()` if the user discards. The close
     * icon, Cancel and `closeDialog()` still close it.
     */
    has_unsaved_changes = false;
    /**
     * Data-id of an external element to use as the trigger. When provided, clicking the trigger will toggle the dialog.
     */
    trigger_id;
    /**
     * Accessible name for the dialog. Leave unset when the slotted `at-card` or
     * `at-header` carries a title — that title is used as the name instead.
     */
    aria_label;
    /**
     * Internal state to track if dialog is open
     */
    isOpen = false;
    labelledById;
    /**
     * Emits an event when the dialog is toggled, with `event.detail` being true if the dialog is now open.
     * Emitted exactly once per open and once per close, whichever path caused it.
     */
    atuiDialogChange;
    /**
     * Emits once each time the dialog closes, with `event.detail.reason` describing
     * which path closed it. Always accompanies an `atuiDialogChange(false)`.
     * Does not bubble, so a listener on an outer dialog never hears a nested
     * dialog close. Run a dialog's cleanup here, whatever the reason.
     */
    atuiDialogClose;
    /**
     * Emits when the user tries to dismiss the dialog with Escape or a click
     * outside and it stays open, because of `has_unsaved_changes`, `close_esc`
     * or `close_backdrop`. `event.detail.reason` names the path. A host guarding
     * unsaved input opens its discard confirm here. Does not bubble, so an
     * outer dialog never hears a nested dialog refuse.
     */
    atuiDialogCloseRefused;
    get closesOnEsc() {
        return this.close_esc && !this.has_unsaved_changes;
    }
    get closesOnBackdrop() {
        return this.close_backdrop && !this.has_unsaved_changes;
    }
    dialogId = `dialog-${Math.random().toString(36).substring(2, 11)}`;
    dialog;
    dialogWrapper;
    /**
     * A non-modal dialog (backdrop=false) opens via the plain `.show()` path, which renders a
     * real position:fixed element subject to ordinary ancestor positioning — unlike backdrop=true
     * (`.showModal()`), which promotes it to the top layer regardless of ancestors. Nested inside
     * at-sidebar-inset, that plain position:fixed would otherwise escape the content region the
     * same way at-side-panel's did (see at-side-panel.tsx's insideSidebarInset), floating over
     * the full viewport instead of staying confined. Computed live, not cached, so a reparent
     * after mount isn't stuck on a stale answer.
     */
    get isContainedToSidebarInset() {
        return !this.backdrop && !!this.el.closest('at-sidebar-inset');
    }
    triggerEls = [];
    externalTriggerListeners = [];
    /**
     * Toggles the dialog modal between open and closed states
     * @returns Promise that resolves when the dialog state is toggled
     */
    async toggleDialog() {
        if (this.isOpen) {
            await this.closeDialog();
        }
        else {
            await this.openDialog();
        }
    }
    /**
     * Opens the dialog modal
     * @returns Promise that resolves when the dialog is opened
     */
    async openDialog() {
        if (this.dialog && !this.isOpen) {
            this.resolveLabelledBy();
            if (this.backdrop === true) {
                this.dialog.showModal();
            }
            else {
                this.dialog.show();
            }
            this.isOpen = true;
            this.atuiDialogChange.emit(this.isOpen);
        }
    }
    /**
     * Closes the dialog modal
     * @returns Promise that resolves when the dialog is closed
     */
    async closeDialog() {
        this.dismiss('programmatic');
    }
    /**
     * Names the dialog from the slotted card or header title, which modal-workflows
     * § 5.3 requires and only the host can supply. Resolved on open rather than
     * on load because the slotted card renders its title on its own schedule,
     * and a title bound to app state can change between openings.
     */
    resolveLabelledBy() {
        if (this.aria_label) {
            this.labelledById = undefined;
            return;
        }
        const title = this.el.querySelector('[data-name="card-title"]') ??
            this.el.querySelector('[data-name="header-title"]');
        if (!title) {
            this.labelledById = undefined;
            return;
        }
        if (!title.id) {
            title.id = `${this.dialogId}-title`;
        }
        this.labelledById = title.id;
    }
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
    dismiss(reason) {
        if (!this.dialog || !this.isOpen) {
            return;
        }
        this.isOpen = false;
        this.dialog.close();
        this.dialog.removeAttribute('open');
        this.atuiDialogChange.emit(false);
        this.atuiDialogClose.emit({ reason });
    }
    /**
     * Getter method for the open state of the dialog
     * @returns The current open state of the dialog
     */
    async getIsOpen() {
        return this.isOpen;
    }
    /**
     * The native `close` event. Reached only when something closed the `<dialog>`
     * without going through `dismiss()` — a `<form method="dialog">` submit in the
     * slot, say. Anything this component initiated has already cleared `isOpen`,
     * so `dismiss()` returns immediately and nothing is emitted twice.
     */
    handleDialogClose = () => {
        this.dismiss('close');
    };
    /**
     * Escape is handled here rather than left to the browser so the close carries
     * a reason and can be suppressed. `preventDefault()` runs on both branches:
     * without it the browser would close the dialog itself, which would either
     * bypass a refused Escape or report the close as `'close'`.
     *
     * An Escape that arrives already `defaultPrevented` was spent by an inner
     * layer (an open menu, tooltip or nested dialog) dismissing itself.
     */
    handleKeyDown = (event) => {
        if (event.key !== 'Escape' || !this.isOpen || event.defaultPrevented) {
            return;
        }
        event.preventDefault();
        if (this.closesOnEsc) {
            this.dismiss('esc');
        }
        else {
            this.atuiDialogCloseRefused.emit({ reason: 'esc' });
        }
    };
    /**
     * The browser's own Escape handling surfaces as `cancel` and can reach the
     * dialog without a keydown this component sees. Suppress it too, so
     * a refused Escape holds however it arrives.
     */
    handleCancel = (event) => {
        event.preventDefault();
        if (this.closesOnEsc) {
            this.dismiss('esc');
        }
        else if (this.isOpen) {
            this.atuiDialogCloseRefused.emit({ reason: 'esc' });
        }
    };
    offClickHandler(event) {
        if (!this.dialog?.open || this.dialogWrapper?.contains(event.target)) {
            return;
        }
        if (stackedDialog.isInDialogStackedAbove(event.target, this.dialog))
            return;
        if (this.closesOnBackdrop) {
            this.dismiss('backdrop');
        }
        else if (this.backdrop || this.close_backdrop) {
            this.atuiDialogCloseRefused.emit({ reason: 'backdrop' });
        }
    }
    async componentDidLoad() {
        if (this.trigger_id) {
            this.triggerEls = Array.from(document.querySelectorAll(`[data-dialog="${this.trigger_id}"]`));
            if (this.triggerEls.length === 0) {
                console.warn(`atui-dialog: No elements found with data-dialog="${this.trigger_id}"`);
                return;
            }
            this.setupExternalTriggerListeners();
        }
    }
    disconnectedCallback() {
        this.cleanupExternalTriggerListeners();
    }
    cleanupExternalTriggerListeners() {
        this.externalTriggerListeners.forEach(({ element, event, handler }) => {
            element.removeEventListener(event, handler);
        });
        this.externalTriggerListeners = [];
    }
    setupExternalTriggerListeners() {
        if (!this.triggerEls || this.triggerEls.length === 0)
            return;
        const clickHandler = async (event) => {
            event.preventDefault();
            event.stopPropagation();
            await this.toggleDialog();
        };
        const keydownHandler = async (event) => {
            switch (event.key) {
                case 'Enter':
                case ' ':
                    event.preventDefault();
                    await this.toggleDialog();
                    break;
            }
        };
        this.triggerEls.forEach((el) => {
            el.addEventListener('click', clickHandler);
            el.addEventListener('keydown', keydownHandler);
            this.externalTriggerListeners.push({ element: el, event: 'click', handler: clickHandler }, { element: el, event: 'keydown', handler: keydownHandler });
        });
    }
    render() {
        return (index.h(index.Host, { key: '50e7ef242455ffaa2c108ff7cd27e4ce52c70e7a', "data-open": this.isOpen }, index.h("dialog", { key: '3fe4359131a2b577c254d06a0ff743bc0d29241c', ref: (el) => (this.dialog = el), "data-name": "dialog", class: `${this.backdrop ? 'backdrop' : ''} ${this.isContainedToSidebarInset ? 'contained' : ''}`, role: this.role, "aria-modal": "true", "aria-label": this.aria_label ?? undefined, "aria-labelledby": this.aria_label ? undefined : this.labelledById, onClose: this.handleDialogClose, onCancel: this.handleCancel, onKeyDown: this.handleKeyDown }, index.h("div", { key: '7ba97b51aaf86e471c365571dd01f0998cf817cb', "data-name": "content", ref: (el) => (this.dialogWrapper = el) }, index.h("slot", { key: '440f04ac6b8c51023e6db26dca11fa1cef6522c4' })))));
    }
};
AtDialogComponent.style = atDialogCss();

exports.at_dialog = AtDialogComponent;
