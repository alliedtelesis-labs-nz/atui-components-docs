import { h, Host, } from "@stencil/core";
import { computePosition, flip, shift, offset, size, autoUpdate, } from "@floating-ui/dom";
import { findSlottedTrigger, resolveTriggerTarget, } from "../../utils/slotted-trigger-target";
import { watchTriggerMove } from "../../utils/trigger-move-watch";
export class AtMenu {
    /**
     * Menu's x offset from edge in pixels. Only applied for origin_x = 'start' | 'end'
     */
    offset_x = 0;
    /**
     * Menu's y offset from edge in pixels. Only applied for origin_y = 'top' | 'bottom'
     */
    offset_y = 0;
    /**
     * Position of opened menu element relative to the trigger element.
     */
    position = 'bottom';
    /**
     * Alignment of opened menu element relative to trigger element.
     */
    align = 'start';
    /**
     * String representing the 'width' style of the menu element ('NUMpx').
     * To fit menu to content use width="fit-content" - Avoid width='auto' or 'inherit' as this will result in 100% width.
     */
    width = 'fit-content';
    /**
     * Maximum CSS height for menu (e.g., '300px', '50vh').
     * When provided, menu's max-height will be the minimum of the available viewport space and this value.
     */
    max_height;
    /**
     * Prevent closing of menu when options are selected. Used for multi-selection controls.
     */
    autoclose = true;
    /**
     * Event type that triggers the menu open state. Click or Hover. A click menu follows its trigger on a scroll and closes when the page moves the trigger any other way. A hover menu closes whenever its trigger moves, including on a scroll.
     */
    trigger = 'click';
    /**
     * Close the menu when the user clicks within the menu panel. Default for single selection menus.
     */
    role = 'menu';
    /**
     * Prevent opening menu
     */
    disabled = false;
    /**
     * Keep the menu open while the user interacts with the rest of the page. A persistent menu ignores outside clicks, focus leaving and item clicks, and opens or closes only from its trigger or the open/close/toggle methods. It follows its trigger when the trigger moves, where other menus close. It never takes focus when opened. Escape still closes it when focus is on the trigger or inside the panel.
     */
    is_persistent = false;
    /**
     * Target an external element to use as the trigger. When provided, clicking an element wia matching data-menu attribute value will toggle the side panel.     */
    trigger_id;
    handleTriggerIdChange() {
        if (!this.hasLoaded)
            return;
        if (this.isOpen) {
            this.closeMenu();
        }
        // The host binds the trigger's data attribute in the same pass, possibly
        // after this prop.
        queueMicrotask(() => {
            if (this.el.isConnected)
                this.bindTriggers();
        });
    }
    disabledChanged(newValue) {
        if (newValue && this.isOpen) {
            this.closeMenu();
        }
    }
    isOpen = false;
    triggerEl;
    menuEl;
    triggerEls = [];
    popoverId;
    cleanupAutoUpdate;
    updatePosition = async () => {
        if (this.triggerEl && this.menuEl && this.isOpen) {
            await this.updateFloatingPosition();
        }
        else {
            this.cleanupFloatingUI();
        }
    };
    el;
    /**
     * Toggles the dropdown menu's open state.
     */
    async toggleMenu() {
        if (this.disabled) {
            return;
        }
        if (this.menuEl) {
            this.menuEl.togglePopover();
            this.isOpen = this.menuEl.matches(':popover-open');
        }
        this.atuiMenuStateChange.emit(this.isOpen);
        await this.updatePosition();
        this.updateAriaExpanded();
    }
    /**
     * Opens the dropdown menu.
     */
    async openMenu() {
        if (this.disabled) {
            return;
        }
        if (this.menuEl) {
            this.menuEl.showPopover();
            this.isOpen = true;
        }
        this.atuiMenuStateChange.emit(true);
        await this.updatePosition();
        this.updateAriaExpanded();
        if (this.trigger === 'click' && !this.is_persistent) {
            this.focusIntoMenu();
        }
    }
    /**
     * Closes the dropdown menu.
     */
    async closeMenu() {
        const focusWasInMenu = !!this.menuEl?.contains(document.activeElement);
        const wasOpen = this.isOpen;
        if (this.menuEl) {
            this.menuEl.hidePopover();
            this.isOpen = false;
        }
        this.cleanupFloatingUI();
        if (wasOpen) {
            this.atuiMenuStateChange.emit(false);
        }
        this.updateAriaExpanded();
        if (focusWasInMenu) {
            this.returnFocusToTrigger();
        }
    }
    updateAriaExpanded() {
        if (this.trigger_id) {
            this.triggerEl?.setAttribute('aria-expanded', this.isOpen ? 'true' : 'false');
            return;
        }
        this.syncSlottedTriggerAria();
    }
    popupTriggerEl;
    syncSlottedTriggerAria() {
        const target = resolveTriggerTarget(findSlottedTrigger(this.el, 'menu-trigger'));
        if (target !== this.popupTriggerEl) {
            this.clearSlottedTriggerAria();
            const declaresOwnPopupState = target?.hasAttribute('aria-haspopup') ||
                target?.hasAttribute('aria-expanded');
            this.popupTriggerEl = declaresOwnPopupState ? undefined : target;
        }
        if (this.popupTriggerEl) {
            this.popupTriggerEl.setAttribute('aria-haspopup', 'true');
            this.popupTriggerEl.setAttribute('aria-expanded', this.isOpen ? 'true' : 'false');
        }
    }
    clearSlottedTriggerAria() {
        if (this.popupTriggerEl) {
            this.popupTriggerEl.removeAttribute('aria-haspopup');
            this.popupTriggerEl.removeAttribute('aria-expanded');
            this.popupTriggerEl = undefined;
        }
    }
    static FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    focusIntoMenu() {
        if (!this.menuEl)
            return;
        const target = this.menuEl.querySelector(AtMenu.FOCUSABLE_SELECTOR);
        (target ?? this.menuEl).focus();
    }
    returnFocusToTrigger() {
        const trigger = this.triggerEl ?? this.triggerEls[0];
        if (!trigger)
            return;
        const target = trigger.matches(AtMenu.FOCUSABLE_SELECTOR)
            ? trigger
            : trigger.querySelector(AtMenu.FOCUSABLE_SELECTOR);
        (target ?? trigger).focus();
    }
    /**
     * Return the current menu open state
     */
    async getIsOpen() {
        return this.isOpen;
    }
    /**
     * Emits an event containing the open menu state.
     */
    atuiMenuStateChange;
    timedOutCloser;
    hasLoaded = false;
    bindTriggers() {
        this.cleanupExternalTriggerListeners();
        if (this.trigger_id) {
            this.clearSlottedTriggerAria();
            this.triggerEl = undefined;
            this.triggerEls = Array.from(document.querySelectorAll(`[data-menu="${this.trigger_id}"]`));
            if (this.triggerEls.length === 0) {
                console.warn(`atui-menu: No elements found with data-menu="${this.trigger_id}"`);
                return;
            }
            this.setupExternalTriggerListeners();
        }
        else {
            this.triggerEls = [];
            this.triggerEl = this.el.querySelector('[data-name="menu-trigger"]');
            this.syncSlottedTriggerAria();
        }
    }
    async componentDidLoad() {
        this.popoverId = `atui-menu-${Math.random().toString(36).substr(2, 9)}`;
        this.bindTriggers();
        setTimeout(() => this.setupPopoverEventListeners(), 0);
        if (this.trigger === 'click') {
            this.addOutsideListeners();
        }
        if (this.trigger === 'hover') {
            this.addFocusinListener();
        }
        this.hasLoaded = true;
    }
    pointerDownInside = false;
    /**
     * True when the target sits within this menu's panel or one of its
     * triggers. A nested menu (e.g. an at-select dropdown) renders its popover
     * inside this menu's panel, so its content is covered by menuEl.contains.
     */
    isInsideMenuOrTrigger(target) {
        if (!target)
            return false;
        const isInsideMenu = !!this.menuEl?.contains(target);
        const isInsideTrigger = !!this.triggerEl?.contains(target) ||
            this.triggerEls.some((el) => el.contains(target));
        return isInsideMenu || isInsideTrigger;
    }
    pointerDownHandler = (event) => {
        if (!this.isOpen)
            return;
        this.pointerDownInside = this.isInsideMenuOrTrigger(event.target);
    };
    outsideClickHandler = (event) => {
        if (!this.isOpen || this.is_persistent)
            return;
        const isInside = this.isInsideMenuOrTrigger(event.target);
        const startedInside = this.pointerDownInside;
        this.pointerDownInside = false;
        if (!isInside && !startedInside) {
            this.closeMenu();
        }
    };
    outsideKeydownHandler = (event) => {
        if (!this.isOpen)
            return;
        if (event.key === 'Escape') {
            if (this.menuEl?.querySelector('[data-name="menu-content-wrapper"]:popover-open')) {
                return;
            }
            if (this.is_persistent &&
                !this.isInsideMenuOrTrigger(event.target)) {
                return;
            }
            if (event.defaultPrevented)
                return;
            event.preventDefault();
            this.closeMenu();
            return;
        }
        if (this.is_persistent)
            return;
        if (event.key === 'Enter' || event.key === ' ') {
            if (!this.isInsideMenuOrTrigger(event.target)) {
                this.closeMenu();
            }
        }
    };
    outsideFocusinHandler = (event) => {
        if (!this.isOpen || this.is_persistent)
            return;
        if (!this.isInsideMenuOrTrigger(event.target)) {
            this.closeMenu();
        }
    };
    addOutsideListeners() {
        document.addEventListener('pointerdown', this.pointerDownHandler, true);
        document.addEventListener('click', this.outsideClickHandler, true);
        document.addEventListener('keydown', this.outsideKeydownHandler, true);
    }
    removeOutsideListeners() {
        document.removeEventListener('pointerdown', this.pointerDownHandler, true);
        document.removeEventListener('click', this.outsideClickHandler, true);
        document.removeEventListener('keydown', this.outsideKeydownHandler, true);
    }
    addFocusinListener() {
        document.addEventListener('focusin', this.outsideFocusinHandler, true);
    }
    removeFocusinListener() {
        document.removeEventListener('focusin', this.outsideFocusinHandler, true);
    }
    setupPopoverEventListeners() {
        if (this.menuEl) {
            this.menuEl.addEventListener('toggle', (event) => {
                const customEvent = event;
                const wasOpen = this.isOpen;
                this.isOpen = customEvent.newState === 'open';
                if (this.isOpen !== wasOpen) {
                    this.atuiMenuStateChange.emit(this.isOpen);
                }
                if (this.isOpen) {
                    requestAnimationFrame(() => this.updatePosition());
                }
                else {
                    this.cleanupFloatingUI();
                }
            });
        }
    }
    setupExternalTriggerListeners() {
        if (!this.triggerEls || this.triggerEls.length === 0)
            return;
        this.triggerEls.forEach((el) => {
            const listeners = [];
            if (this.trigger === 'hover') {
                const mouseEnterHandler = () => {
                    if (!this.disabled) {
                        this.triggerEl = el;
                        this.mouseEnterHandler();
                    }
                };
                const mouseLeaveHandler = () => {
                    if (!this.disabled) {
                        this.triggerEl = el;
                        this.mouseLeaveHandler();
                    }
                };
                listeners.push({ event: 'mouseenter', handler: mouseEnterHandler }, { event: 'mouseleave', handler: mouseLeaveHandler });
            }
            if (this.trigger === 'click') {
                const clickHandler = async (event) => {
                    if (!this.disabled) {
                        event.preventDefault();
                        event.stopPropagation();
                        this.triggerEl = el;
                        if (this.isOpen) {
                            await this.closeMenu();
                        }
                        else {
                            await this.openMenu();
                        }
                    }
                };
                listeners.push({ event: 'click', handler: clickHandler });
            }
            const keydownHandler = async (event) => {
                if (!this.disabled) {
                    this.triggerEl = el;
                    switch (event.key) {
                        case 'Escape':
                            await this.closeMenu();
                            break;
                        case 'Enter':
                        case ' ':
                            event.preventDefault();
                            if (event.repeat)
                                break;
                            await this.toggleMenu();
                            break;
                    }
                }
            };
            listeners.push({ event: 'keydown', handler: keydownHandler });
            listeners.forEach(({ event, handler }) => {
                el.addEventListener(event, handler);
                this.externalTriggerListeners.push({
                    element: el,
                    event,
                    handler,
                });
            });
            el.setAttribute('aria-haspopup', 'true');
            el.setAttribute('aria-expanded', 'false');
        });
    }
    disconnectedCallback() {
        this.isOpen = false;
        this.cleanupFloatingUI();
        this.cleanupExternalTriggerListeners();
        this.clearSlottedTriggerAria();
        if (this.trigger === 'click') {
            this.removeOutsideListeners();
        }
        if (this.trigger === 'hover') {
            this.removeFocusinListener();
        }
    }
    externalTriggerListeners = [];
    cleanupExternalTriggerListeners() {
        this.externalTriggerListeners.forEach(({ element, event, handler }) => {
            element.removeEventListener(event, handler);
            element.removeAttribute('aria-haspopup');
            element.removeAttribute('aria-expanded');
        });
        this.externalTriggerListeners = [];
    }
    async mouseEnterHandler() {
        if (this.timedOutCloser)
            clearTimeout(this.timedOutCloser);
        if (!this.isOpen) {
            await this.openMenu();
        }
    }
    async mouseLeaveHandler() {
        if (this.is_persistent)
            return;
        await this.closeMenu();
    }
    /** Follows the trigger on every animation frame, so it runs only while the menu is open. */
    async setupFloatingUI() {
        if (this.cleanupAutoUpdate) {
            this.cleanupAutoUpdate();
        }
        if (this.el.isConnected && this.triggerEl && this.menuEl) {
            const observer = new IntersectionObserver((entries) => {
                if (!entries[0].isIntersecting && this.isOpen) {
                    this.mouseLeaveHandler();
                }
            }, { threshold: 0 });
            observer.observe(this.triggerEl);
            const triggerMove = watchTriggerMove(this.triggerEl, {
                followsScroll: this.trigger === 'click',
            });
            this.cleanupAutoUpdate = autoUpdate(this.triggerEl, this.menuEl, () => {
                if (this.isOpen &&
                    !this.is_persistent &&
                    triggerMove.hasMoved()) {
                    // Floating UI schedules its next frame after this callback
                    // returns; closing later lets the cleanup cancel that frame.
                    queueMicrotask(() => this.closeMenu());
                    return;
                }
                if (this.isOpen) {
                    const placement = this.getFloatingUIPlacement();
                    const strategy = 'fixed';
                    const maxHeightProp = this.max_height;
                    computePosition(this.triggerEl, this.menuEl, {
                        placement,
                        strategy,
                        middleware: [
                            offset(this.position === 'bottom' ||
                                this.position === 'top'
                                ? this.offset_y
                                : this.offset_x),
                            flip({
                                fallbackStrategy: 'bestFit',
                                padding: 8,
                            }),
                            // No crossAxis shift: it slides a menu that fits on
                            // neither side over its own trigger. size shrinks it
                            // to the side flip chose instead.
                            shift({ padding: 8 }),
                            size({
                                padding: 8,
                                apply({ availableWidth, availableHeight, elements, }) {
                                    const maxHeightValue = maxHeightProp
                                        ? `min(${availableHeight}px, ${maxHeightProp})`
                                        : `${availableHeight}px`;
                                    Object.assign(elements.floating.style, {
                                        maxHeight: maxHeightValue,
                                        maxWidth: `${availableWidth}px`,
                                        minWidth: '0',
                                        overflowY: 'auto',
                                    });
                                },
                            }),
                        ],
                    }).then(({ x, y }) => {
                        const styles = {
                            position: strategy,
                            left: `${x}px`,
                            top: `${y}px`,
                            margin: '0',
                            transform: 'none',
                        };
                        if (this.width) {
                            styles.width = this.width;
                        }
                        Object.assign(this.menuEl.style, styles);
                    });
                }
            }, {
                ancestorScroll: true,
                ancestorResize: true,
                elementResize: true,
                layoutShift: true,
                animationFrame: true,
            });
            const originalCleanup = this.cleanupAutoUpdate;
            this.cleanupAutoUpdate = () => {
                originalCleanup();
                observer.disconnect();
                triggerMove.dispose();
            };
        }
    }
    cleanupFloatingUI() {
        if (this.cleanupAutoUpdate) {
            this.cleanupAutoUpdate();
            this.cleanupAutoUpdate = undefined;
        }
    }
    async updateFloatingPosition() {
        if (!this.triggerEl || !this.menuEl)
            return;
        await this.setupFloatingUI();
    }
    getFloatingUIPlacement() {
        const positionMap = {
            top: 'top',
            bottom: 'bottom',
            left: 'left',
            right: 'right',
        };
        const alignMap = {
            start: 'start',
            end: 'end',
        };
        const position = positionMap[this.position] || 'bottom';
        const align = alignMap[this.align] || 'start';
        return `${position}-${align}`;
    }
    render() {
        return (h(Host, { key: '440018762130e4a80d538d4679e0168dff0fe89a', class: "relative", onBlur: (e) => {
                if (this.disabled || !this.isOpen || this.is_persistent)
                    return;
                const related = e.relatedTarget;
                if (!this.menuEl?.contains(related)) {
                    this.closeMenu();
                }
            } }, !this.trigger_id && (h("div", { key: '7d63741e7e2dc24f8679aea45244827929f48704', "data-name": "menu-trigger", ref: (el) => (this.triggerEl = el), onMouseEnter: () => this.trigger === 'hover' && !this.disabled
                ? this.mouseEnterHandler()
                : null, onKeyDown: async (event) => {
                switch (event.key) {
                    case 'Escape':
                        await this.closeMenu();
                        break;
                    case 'Enter':
                    case ' ':
                        event.preventDefault();
                        if (event.repeat)
                            break;
                        await this.toggleMenu();
                        break;
                }
            }, onMouseLeave: () => this.trigger === 'hover' && !this.disabled
                ? this.mouseLeaveHandler()
                : null, onClick: async (event) => {
                if (this.trigger === 'click' && !this.disabled) {
                    event.preventDefault();
                    event.stopPropagation();
                    if (this.isOpen) {
                        await this.closeMenu();
                    }
                    else {
                        await this.openMenu();
                    }
                }
            }, class: this.disabled ? 'contents' : '' }, h("slot", { key: 'e353cbe3764972520841175ad007f0c1aa48a1bc', name: "menu-trigger" }))), h("div", { key: '85ba70b1d2af23caae9fc32a29ef23c2e0a9b238', role: this.role, "data-position": this.position, "data-align": this.align, ref: (el) => (this.menuEl = el), "aria-hidden": `${this.isOpen ? 'false' : 'true'}`, popover: "manual", tabindex: -1, id: this.popoverId, onMouseEnter: () => this.trigger === 'hover' &&
                !this.disabled &&
                this.mouseEnterHandler(), onMouseLeave: () => this.trigger === 'hover' &&
                !this.disabled &&
                this.mouseLeaveHandler(), onKeyDown: async (event) => {
                if (event.key === 'Enter' ||
                    event.key === ' ' ||
                    event.key === 'Escape') {
                    if (this.autoclose) {
                        await this.mouseLeaveHandler();
                    }
                }
            }, onClick: () => this.autoclose && this.mouseLeaveHandler(), class: `bg-menu border-muted rounded-menu w-max min-w-0 flex-none border p-4 shadow-lg transition-opacity duration-150 ${this.isOpen ? 'opacity-100' : 'opacity-0'}`, "data-name": "menu-content-wrapper" }, h("slot", { key: 'ec49138807d20b93f3cbc986c4fcbe713a029e60' }))));
    }
    static get is() { return "at-menu"; }
    static get properties() {
        return {
            "offset_x": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Menu's x offset from edge in pixels. Only applied for origin_x = 'start' | 'end'"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "offset_x",
                "defaultValue": "0"
            },
            "offset_y": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Menu's y offset from edge in pixels. Only applied for origin_y = 'top' | 'bottom'"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "offset_y",
                "defaultValue": "0"
            },
            "position": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtPosition",
                    "resolved": "\"bottom\" | \"left\" | \"right\" | \"top\"",
                    "references": {
                        "AtPosition": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-menu/at-menu.tsx",
                            "id": "src/components/at-menu/at-menu.tsx::AtPosition"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Position of opened menu element relative to the trigger element."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "position",
                "defaultValue": "'bottom'"
            },
            "align": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtAlign",
                    "resolved": "\"end\" | \"start\"",
                    "references": {
                        "AtAlign": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-menu/at-menu.tsx",
                            "id": "src/components/at-menu/at-menu.tsx::AtAlign"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Alignment of opened menu element relative to trigger element."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "align",
                "defaultValue": "'start'"
            },
            "width": {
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
                    "text": "String representing the 'width' style of the menu element ('NUMpx').\nTo fit menu to content use width=\"fit-content\" - Avoid width='auto' or 'inherit' as this will result in 100% width."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "width",
                "defaultValue": "'fit-content'"
            },
            "max_height": {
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
                    "text": "Maximum CSS height for menu (e.g., '300px', '50vh').\nWhen provided, menu's max-height will be the minimum of the available viewport space and this value."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "max_height"
            },
            "autoclose": {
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
                    "text": "Prevent closing of menu when options are selected. Used for multi-selection controls."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "autoclose",
                "defaultValue": "true"
            },
            "trigger": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtOpenOn",
                    "resolved": "\"click\" | \"hover\"",
                    "references": {
                        "AtOpenOn": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-menu/at-menu.tsx",
                            "id": "src/components/at-menu/at-menu.tsx::AtOpenOn"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Event type that triggers the menu open state. Click or Hover. A click menu follows its trigger on a scroll and closes when the page moves the trigger any other way. A hover menu closes whenever its trigger moves, including on a scroll."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "trigger",
                "defaultValue": "'click'"
            },
            "role": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtAriaRole",
                    "resolved": "\"listbox\" | \"menu\" | \"presentation\"",
                    "references": {
                        "AtAriaRole": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-menu/at-menu.tsx",
                            "id": "src/components/at-menu/at-menu.tsx::AtAriaRole"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Close the menu when the user clicks within the menu panel. Default for single selection menus."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "role",
                "defaultValue": "'menu'"
            },
            "disabled": {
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
                    "text": "Prevent opening menu"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "disabled",
                "defaultValue": "false"
            },
            "is_persistent": {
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
                    "text": "Keep the menu open while the user interacts with the rest of the page. A persistent menu ignores outside clicks, focus leaving and item clicks, and opens or closes only from its trigger or the open/close/toggle methods. It follows its trigger when the trigger moves, where other menus close. It never takes focus when opened. Escape still closes it when focus is on the trigger or inside the panel."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "is_persistent",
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
                    "text": "Target an external element to use as the trigger. When provided, clicking an element wia matching data-menu attribute value will toggle the side panel."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "trigger_id"
            }
        };
    }
    static get states() {
        return {
            "isOpen": {}
        };
    }
    static get events() {
        return [{
                "method": "atuiMenuStateChange",
                "name": "atuiMenuStateChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emits an event containing the open menu state."
                },
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "toggleMenu": {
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
                    "text": "Toggles the dropdown menu's open state.",
                    "tags": []
                }
            },
            "openMenu": {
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
                    "text": "Opens the dropdown menu.",
                    "tags": []
                }
            },
            "closeMenu": {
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
                    "text": "Closes the dropdown menu.",
                    "tags": []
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
                    "text": "Return the current menu open state",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "trigger_id",
                "methodName": "handleTriggerIdChange",
                "handlerOptions": {
                    "immediate": true
                }
            }, {
                "propName": "disabled",
                "methodName": "disabledChanged"
            }];
    }
}
