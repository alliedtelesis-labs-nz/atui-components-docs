import { h, Host, } from "@stencil/core";
import { isInDialogStackedAbove } from "../../utils/stacked-dialog";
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
export class AtDialogComponent {
    el;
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
        if (isInDialogStackedAbove(event.target, this.dialog))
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
        return (h(Host, { key: '50e7ef242455ffaa2c108ff7cd27e4ce52c70e7a', "data-open": this.isOpen }, h("dialog", { key: '3fe4359131a2b577c254d06a0ff743bc0d29241c', ref: (el) => (this.dialog = el), "data-name": "dialog", class: `${this.backdrop ? 'backdrop' : ''} ${this.isContainedToSidebarInset ? 'contained' : ''}`, role: this.role, "aria-modal": "true", "aria-label": this.aria_label ?? undefined, "aria-labelledby": this.aria_label ? undefined : this.labelledById, onClose: this.handleDialogClose, onCancel: this.handleCancel, onKeyDown: this.handleKeyDown }, h("div", { key: '7ba97b51aaf86e471c365571dd01f0998cf817cb', "data-name": "content", ref: (el) => (this.dialogWrapper = el) }, h("slot", { key: '440f04ac6b8c51023e6db26dca11fa1cef6522c4' })))));
    }
    static get is() { return "at-dialog"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["at-dialog.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["at-dialog.css"]
        };
    }
    static get properties() {
        return {
            "role": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "'dialog' | 'alertdialog'",
                    "resolved": "\"alertdialog\" | \"dialog\"",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Role of the dialog element. Can be either 'dialog' or 'alertdialog'"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "role",
                "defaultValue": "'dialog'"
            },
            "backdrop": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Whether to show a backdrop behind the panel, prevents any interaction with background UI."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "backdrop",
                "defaultValue": "true"
            },
            "close_backdrop": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Will close the dialog if clicked"
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "close_backdrop",
                "defaultValue": "false"
            },
            "close_esc": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Whether pressing Escape dismisses the dialog. For a form holding unsaved\ninput, set `has_unsaved_changes` instead."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "close_esc",
                "defaultValue": "true"
            },
            "has_unsaved_changes": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Set while the dialog holds input the user has not saved. Escape and a\nclick outside then leave the dialog open and emit\n`atuiDialogCloseRefused`, where the host opens its discard confirm and\ncloses the dialog via `closeDialog()` if the user discards. The close\nicon, Cancel and `closeDialog()` still close it."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "has_unsaved_changes",
                "defaultValue": "false"
            },
            "trigger_id": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Data-id of an external element to use as the trigger. When provided, clicking the trigger will toggle the dialog."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "trigger_id"
            },
            "aria_label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Accessible name for the dialog. Leave unset when the slotted `at-card` or\n`at-header` carries a title \u2014 that title is used as the name instead."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria_label"
            }
        };
    }
    static get states() {
        return {
            "isOpen": {},
            "labelledById": {}
        };
    }
    static get events() {
        return [{
                "method": "atuiDialogChange",
                "name": "atuiDialogChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emits an event when the dialog is toggled, with `event.detail` being true if the dialog is now open.\nEmitted exactly once per open and once per close, whichever path caused it."
                },
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                }
            }, {
                "method": "atuiDialogClose",
                "name": "atuiDialogClose",
                "bubbles": false,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emits once each time the dialog closes, with `event.detail.reason` describing\nwhich path closed it. Always accompanies an `atuiDialogChange(false)`.\nDoes not bubble, so a listener on an outer dialog never hears a nested\ndialog close. Run a dialog's cleanup here, whatever the reason."
                },
                "complexType": {
                    "original": "{ reason: AtDialogCloseReason }",
                    "resolved": "{ reason: AtDialogCloseReason; }",
                    "references": {
                        "AtDialogCloseReason": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-dialog/at-dialog.tsx",
                            "id": "src/components/at-dialog/at-dialog.tsx::AtDialogCloseReason"
                        }
                    }
                }
            }, {
                "method": "atuiDialogCloseRefused",
                "name": "atuiDialogCloseRefused",
                "bubbles": false,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emits when the user tries to dismiss the dialog with Escape or a click\noutside and it stays open, because of `has_unsaved_changes`, `close_esc`\nor `close_backdrop`. `event.detail.reason` names the path. A host guarding\nunsaved input opens its discard confirm here. Does not bubble, so an\nouter dialog never hears a nested dialog refuse."
                },
                "complexType": {
                    "original": "{\n        reason: AtDialogCloseRefusedReason;\n    }",
                    "resolved": "{ reason: AtDialogCloseRefusedReason; }",
                    "references": {
                        "AtDialogCloseRefusedReason": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-dialog/at-dialog.tsx",
                            "id": "src/components/at-dialog/at-dialog.tsx::AtDialogCloseRefusedReason"
                        }
                    }
                }
            }];
    }
    static get methods() {
        return {
            "toggleDialog": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Toggles the dialog modal between open and closed states",
                    "tags": [{
                            "name": "returns",
                            "text": "Promise that resolves when the dialog state is toggled"
                        }]
                }
            },
            "openDialog": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Opens the dialog modal",
                    "tags": [{
                            "name": "returns",
                            "text": "Promise that resolves when the dialog is opened"
                        }]
                }
            },
            "closeDialog": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Closes the dialog modal",
                    "tags": [{
                            "name": "returns",
                            "text": "Promise that resolves when the dialog is closed"
                        }]
                }
            },
            "getIsOpen": {
                "complexType": {
                    "signature": "() => Promise<boolean>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<boolean>"
                },
                "docs": {
                    "text": "Getter method for the open state of the dialog",
                    "tags": [{
                            "name": "returns",
                            "text": "The current open state of the dialog"
                        }]
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get listeners() {
        return [{
                "name": "mousedown",
                "method": "offClickHandler",
                "target": "document",
                "capture": false,
                "passive": true
            }];
    }
}
