import { h, Host, } from "@stencil/core";
import { computePosition, flip, shift, offset, autoUpdate, size, } from "@floating-ui/dom";
import { addIdRef, findSlottedTrigger, removeIdRef, resolveTriggerTarget, } from "../../utils/slotted-trigger-target";
import { watchTriggerMove } from "../../utils/trigger-move-watch";
const DEFAULT_TOOLTIP_MAX_WIDTH = 200;
// Focus restored by a closing dialog or menu is not focus-visible, so it does not open the tooltip.
const isKeyboardFocus = (event) => event.target?.matches?.(':focus-visible') ?? false;
/**
 * @category Overlays
 * @description **A tooltip popover component that displays contextual information when hovering over or focusing on an element.**
 *
 * The tooltip closes when its trigger moves, including on a scroll, and follows only when the popover or dialog holding the trigger moves.
 *
 * @slot tooltip-trigger - Shows the tooltip when hovered (only used when trigger_id is not provided)
 * @slot default - Content to go inside the tooltip
 */
export class AtTooltip {
    /**
     * Position of opened tooltip element relative to the trigger element.
     */
    position = 'top';
    /**
     * Alignment of opened tooltip element relative to trigger element.
     */
    align = 'center';
    /**
     * Prevent opening tooltip
     */
    disabled = false;
    /**
     * Maximum width constraint for the tooltip in pixels. Defaults to 200px for readability.
     */
    width = '200px';
    /**
     * Offset in pixels from the edge of the trigger element
     */
    offset = 8;
    /**
     * Delay before showing and hiding the tooltip when interacting with the trigger element.
     */
    delay = 0;
    /**
     * Target an external element to use as the trigger. When provided, hovering or focusing an element with a matching data-tooltip attribute value shows the tooltip.
     * */
    trigger_id;
    /**
     * The popover type the tooltip opens as. With 'auto', any click outside the tooltip closes it, including a click on its own trigger. Use 'manual' for a tooltip that must stay open through a click on its trigger, e.g. one that changes to "Copied". A 'manual' tooltip doesn't close on Escape.
     */
    popover_mode = 'auto';
    handleTriggerIdChange() {
        if (!this.hasLoaded)
            return;
        this.clearPendingTimers();
        if (this.isOpen) {
            this.closeTooltip();
        }
        // The host binds the trigger's data attribute in the same pass, possibly
        // after this prop.
        queueMicrotask(() => {
            if (this.el.isConnected)
                this.bindTriggers();
        });
    }
    async disabledChanged(newValue) {
        if (newValue && this.isOpen) {
            await this.closeTooltip();
        }
    }
    isOpen = false;
    el;
    triggerEl;
    tooltipEl;
    triggerEls = [];
    cleanupAutoUpdate;
    popoverId = `atui-tooltip-${Math.random().toString(36).substr(2, 9)}`;
    showTimeout;
    hideTimeout;
    updatePosition = async () => {
        if (this.triggerEl && this.tooltipEl && this.isOpen) {
            await this.updateFloatingPosition();
        }
    };
    /**
     * Opens the tooltip.
     */
    async openTooltip() {
        if (this.disabled)
            return;
        this.syncSlottedTriggerDescription();
        if (this.tooltipEl) {
            this.tooltipEl.showPopover();
            this.isOpen = true;
        }
        await this.updatePosition();
    }
    /**
     * Closes the tooltip.
     */
    async closeTooltip() {
        if (this.tooltipEl) {
            this.tooltipEl.hidePopover();
            this.isOpen = false;
        }
        this.cleanupFloatingUI();
    }
    /**
     * Capture phase on the document so an open tooltip spends the Escape
     * before an enclosing dialog or side panel sees it: `preventDefault()` is
     * what tells those layers to stay open.
     */
    closeOnEscape(event) {
        if (event.key !== 'Escape' ||
            event.defaultPrevented ||
            this.popover_mode !== 'auto' ||
            !this.tooltipEl?.matches(':popover-open')) {
            return;
        }
        event.preventDefault();
        this.closeTooltip();
    }
    describedTriggerEl;
    syncSlottedTriggerDescription() {
        if (this.trigger_id)
            return;
        const target = resolveTriggerTarget(findSlottedTrigger(this.el, 'tooltip-trigger'));
        if (target === this.describedTriggerEl)
            return;
        this.clearSlottedTriggerDescription();
        if (target) {
            addIdRef(target, 'aria-describedby', this.popoverId);
            this.describedTriggerEl = target;
        }
    }
    clearSlottedTriggerDescription() {
        if (this.describedTriggerEl) {
            removeIdRef(this.describedTriggerEl, 'aria-describedby', this.popoverId);
            this.describedTriggerEl = undefined;
        }
    }
    hasLoaded = false;
    bindTriggers() {
        this.cleanupExternalTriggerListeners();
        if (this.trigger_id) {
            this.clearSlottedTriggerDescription();
            this.triggerEl = undefined;
            this.triggerEls = Array.from(document.querySelectorAll(`[data-tooltip="${this.trigger_id}"]`));
            if (this.triggerEls.length === 0) {
                console.warn(`atui-tooltip: No elements found with data-tooltip="${this.trigger_id}"`);
                return;
            }
            this.setupExternalTriggerListeners();
        }
        else {
            this.triggerEls = [];
            this.triggerEl = this.el.querySelector('[data-name="tooltip-trigger"]');
            this.syncSlottedTriggerDescription();
        }
    }
    async componentDidLoad() {
        this.bindTriggers();
        this.popoverListenerTimeout = setTimeout(() => this.setupPopoverEventListeners(), 0);
        this.hasLoaded = true;
    }
    connectedCallback() {
        if (!this.tooltipEl)
            return;
        this.setupPopoverEventListeners();
        this.bindTriggers();
    }
    disconnectedCallback() {
        clearTimeout(this.popoverListenerTimeout);
        this.listenedTooltipEl?.removeEventListener('toggle', this.handlePopoverToggle);
        this.listenedTooltipEl = undefined;
        this.isOpen = false;
        this.cleanupFloatingUI();
        this.cleanupExternalTriggerListeners();
        this.clearSlottedTriggerDescription();
        this.clearPendingTimers();
    }
    clearPendingTimers() {
        clearTimeout(this.showTimeout);
        this.showTimeout = undefined;
        clearTimeout(this.hideTimeout);
        this.hideTimeout = undefined;
    }
    externalTriggerListeners = [];
    cleanupExternalTriggerListeners() {
        this.externalTriggerListeners.forEach(({ element, event, handler }) => {
            element.removeEventListener(event, handler);
            removeIdRef(element, 'aria-describedby', this.popoverId);
        });
        this.externalTriggerListeners = [];
    }
    popoverListenerTimeout;
    listenedTooltipEl;
    handlePopoverToggle = (event) => {
        this.isOpen = event.newState === 'open';
        if (this.isOpen) {
            requestAnimationFrame(() => {
                this.tooltipEl.style.opacity = '1';
                this.updatePosition();
            });
        }
        else {
            this.tooltipEl.style.opacity = '0';
            this.cleanupFloatingUI();
        }
    };
    setupPopoverEventListeners() {
        if (!this.tooltipEl)
            return;
        this.listenedTooltipEl?.removeEventListener('toggle', this.handlePopoverToggle);
        this.tooltipEl.addEventListener('toggle', this.handlePopoverToggle);
        this.listenedTooltipEl = this.tooltipEl;
    }
    setupExternalTriggerListeners() {
        if (!this.triggerEls || this.triggerEls.length === 0)
            return;
        this.triggerEls.forEach((el) => {
            const showHandler = () => {
                if (!this.disabled) {
                    this.triggerEl = el;
                    this.showHandler();
                }
            };
            const hideHandler = () => {
                if (!this.disabled) {
                    this.triggerEl = el;
                    this.hideHandler();
                }
            };
            el.addEventListener('mouseenter', showHandler);
            el.addEventListener('mouseleave', hideHandler);
            const focusHandler = (event) => {
                if (isKeyboardFocus(event))
                    showHandler();
            };
            el.addEventListener('focusin', focusHandler);
            el.addEventListener('focusout', hideHandler);
            this.externalTriggerListeners.push({
                element: el,
                event: 'mouseenter',
                handler: showHandler,
            }, {
                element: el,
                event: 'mouseleave',
                handler: hideHandler,
            }, {
                element: el,
                event: 'focusin',
                handler: focusHandler,
            }, {
                element: el,
                event: 'focusout',
                handler: hideHandler,
            });
            addIdRef(el, 'aria-describedby', this.popoverId);
        });
    }
    async showHandler() {
        this.syncSlottedTriggerDescription();
        if (this.hideTimeout) {
            clearTimeout(this.hideTimeout);
            this.hideTimeout = undefined;
        }
        if (this.isOpen)
            return;
        if (this.showTimeout) {
            clearTimeout(this.showTimeout);
        }
        this.showTimeout = setTimeout(async () => {
            if (!this.disabled && !this.isOpen) {
                await this.openTooltip();
            }
            this.showTimeout = undefined;
        }, this.delay || 0);
    }
    async hideHandler() {
        if (this.showTimeout) {
            clearTimeout(this.showTimeout);
            this.showTimeout = undefined;
        }
        if (!this.isOpen)
            return;
        const hideDelay = Math.min(this.delay || 0, 150);
        this.hideTimeout = setTimeout(async () => {
            if (this.isOpen) {
                await this.closeTooltip();
            }
            this.hideTimeout = undefined;
        }, hideDelay);
    }
    async setupFloatingUI() {
        if (this.cleanupAutoUpdate) {
            this.cleanupAutoUpdate();
        }
        if (this.el.isConnected && this.triggerEl && this.tooltipEl) {
            const observer = new IntersectionObserver((entries) => {
                if (!entries[0].isIntersecting && this.isOpen) {
                    this.closeTooltip();
                }
            }, { threshold: 0 });
            observer.observe(this.triggerEl);
            const triggerMove = watchTriggerMove(this.triggerEl, {
                followsScroll: false,
            });
            this.cleanupAutoUpdate = autoUpdate(this.triggerEl, this.tooltipEl, () => {
                if (this.isOpen && triggerMove.hasMoved()) {
                    // Floating UI schedules its next frame after this callback
                    // returns; closing later lets the cleanup cancel that frame.
                    queueMicrotask(() => this.closeTooltip());
                    return;
                }
                if (this.isOpen) {
                    const placement = this.getFloatingUIPlacement();
                    const strategy = 'fixed';
                    computePosition(this.triggerEl, this.tooltipEl, {
                        placement,
                        strategy,
                        middleware: [
                            offset(this.offset ?? 8),
                            flip({
                                fallbackStrategy: 'bestFit',
                                padding: 8,
                            }),
                            shift({
                                padding: 8,
                                mainAxis: true,
                                crossAxis: true,
                            }),
                            size({
                                apply: ({ availableWidth, availableHeight, elements, }) => {
                                    const userMax = parseInt((this.width || '200px').toString(), 10) || DEFAULT_TOOLTIP_MAX_WIDTH;
                                    Object.assign(elements.floating.style, {
                                        maxWidth: `${Math.min(availableWidth, userMax)}px`,
                                        maxHeight: `${availableHeight}px`,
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
                            maxWidth: this.width || '200px',
                        };
                        Object.assign(this.tooltipEl.style, styles);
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
        this.cleanupAutoUpdate?.();
        this.cleanupAutoUpdate = undefined;
    }
    async updateFloatingPosition() {
        if (!this.triggerEl || !this.tooltipEl)
            return;
        this.setupFloatingUI();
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
            center: 'center',
        };
        const position = positionMap[this.position] || 'bottom';
        const align = alignMap[this.align] || 'center';
        return `${position}-${align}`;
    }
    render() {
        return (h(Host, { key: 'eaba67cd822d0ab07bd2ab0e6ecce81e16b60cdc', class: "relative" }, !this.trigger_id && (h("div", { key: '4ca86744594e65a8fec6a645f2648c80b04e86c8', "data-name": "tooltip-trigger", ref: (el) => (this.triggerEl = el), class: this.disabled ? 'contents' : '', onMouseEnter: () => !this.disabled ? this.showHandler() : null, onMouseLeave: () => !this.disabled ? this.hideHandler() : null, onFocusin: (event) => !this.disabled && isKeyboardFocus(event)
                ? this.showHandler()
                : null, onFocusout: () => !this.disabled ? this.hideHandler() : null }, h("slot", { key: '6070813d9711c55d033cce7cd5433f0d3d3ffc57', name: "tooltip-trigger" }))), h("div", { key: '83ab6af924288a98a5560b9ca17317dd0d095aef', ref: (el) => (this.tooltipEl = el), "data-position": this.position, "data-align": this.align, popover: this.popover_mode, id: this.popoverId, class: "bg-surface-overlay/90 text-foreground-inv pointer-events-none w-fit rounded-md px-[6px] py-[2px] text-sm leading-tight break-words whitespace-normal opacity-0 shadow-md transition-opacity duration-200 ease-out", "data-name": "tooltip-content-wrapper" }, h("slot", { key: 'e106035ee900de2b71633b3a7b09f3dfd9138e79' }))));
    }
    static get is() { return "at-tooltip"; }
    static get properties() {
        return {
            "position": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtTooltipPosition",
                    "resolved": "\"bottom\" | \"left\" | \"right\" | \"top\"",
                    "references": {
                        "AtTooltipPosition": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-tooltip/at-tooltip.tsx",
                            "id": "src/components/at-tooltip/at-tooltip.tsx::AtTooltipPosition"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Position of opened tooltip element relative to the trigger element."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "position",
                "defaultValue": "'top'"
            },
            "align": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtTooltipAlign",
                    "resolved": "\"center\" | \"end\" | \"start\"",
                    "references": {
                        "AtTooltipAlign": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-tooltip/at-tooltip.tsx",
                            "id": "src/components/at-tooltip/at-tooltip.tsx::AtTooltipAlign"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Alignment of opened tooltip element relative to trigger element."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "align",
                "defaultValue": "'center'"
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
                    "text": "Prevent opening tooltip"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "disabled",
                "defaultValue": "false"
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
                    "text": "Maximum width constraint for the tooltip in pixels. Defaults to 200px for readability."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "width",
                "defaultValue": "'200px'"
            },
            "offset": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Offset in pixels from the edge of the trigger element"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "offset",
                "defaultValue": "8"
            },
            "delay": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Delay before showing and hiding the tooltip when interacting with the trigger element."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "delay",
                "defaultValue": "0"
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
                    "text": "Target an external element to use as the trigger. When provided, hovering or focusing an element with a matching data-tooltip attribute value shows the tooltip."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "trigger_id"
            },
            "popover_mode": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtTooltipPopoverMode",
                    "resolved": "\"auto\" | \"manual\"",
                    "references": {
                        "AtTooltipPopoverMode": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-tooltip/at-tooltip.tsx",
                            "id": "src/components/at-tooltip/at-tooltip.tsx::AtTooltipPopoverMode"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The popover type the tooltip opens as. With 'auto', any click outside the tooltip closes it, including a click on its own trigger. Use 'manual' for a tooltip that must stay open through a click on its trigger, e.g. one that changes to \"Copied\". A 'manual' tooltip doesn't close on Escape."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "popover_mode",
                "defaultValue": "'auto'"
            }
        };
    }
    static get states() {
        return {
            "isOpen": {}
        };
    }
    static get methods() {
        return {
            "openTooltip": {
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
                    "text": "Opens the tooltip.",
                    "tags": []
                }
            },
            "closeTooltip": {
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
                    "text": "Closes the tooltip.",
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
    static get listeners() {
        return [{
                "name": "keydown",
                "method": "closeOnEscape",
                "target": "document",
                "capture": true,
                "passive": false
            }];
    }
}
