'use strict';

var index = require('./index-C2gKiVsd.js');
var triggerMoveWatch = require('./trigger-move-watch-DsJCLp_k.js');

const ICON_REGISTERED_EVENT = 'atuiIconRegistered';
const announcesRegistrations = Symbol.for('atuiAnnouncesIconRegistrations');
function getIcon(name) {
    return window.__atIconRegistry?.get(name);
}
function announceRegistration(name) {
    window.dispatchEvent(new CustomEvent(ICON_REGISTERED_EVENT, { detail: name }));
}
function patchSet(registry) {
    if (registry[announcesRegistrations])
        return;
    const set = registry.set.bind(registry);
    registry.set = (name, icon) => {
        set(name, icon);
        announceRegistration(name);
        return registry;
    };
    registry[announcesRegistrations] = true;
}
/**
 * Apps fill `window.__atIconRegistry` with plain `Map.set` calls, or assign a
 * new Map, so an icon registered after an `at-icon` rendered would otherwise
 * never reach it.
 */
function announceIconRegistrations() {
    const host = window;
    host.__atIconRegistry ??= new Map();
    const descriptor = Object.getOwnPropertyDescriptor(host, '__atIconRegistry');
    if (descriptor?.get?.[announcesRegistrations])
        return;
    let registry = host.__atIconRegistry;
    if (registry instanceof Map)
        patchSet(registry);
    if (!descriptor?.configurable)
        return;
    const get = () => registry;
    get[announcesRegistrations] = true;
    Object.defineProperty(host, '__atIconRegistry', {
        configurable: true,
        enumerable: true,
        get,
        set(next) {
            registry = next;
            if (next instanceof Map) {
                patchSet(next);
                next.forEach((_icon, name) => announceRegistration(name));
            }
        },
    });
}

const AtIcon = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * The name of carbon icon to use
     */
    name;
    /**
     * The size of the icon accepts number (in px), string with CSS units (e.g. "1.5rem"), or one of "xs", "sm", "md", or "lg".
     */
    size = 16;
    isAwaitingRegistration = false;
    componentDidRender() {
        if (!this.name || getIcon(this.name)) {
            this.stopAwaitingRegistration();
            return;
        }
        if (!this.isAwaitingRegistration) {
            announceIconRegistrations();
            window.addEventListener(ICON_REGISTERED_EVENT, this.handleIconRegistered);
            this.isAwaitingRegistration = true;
        }
    }
    disconnectedCallback() {
        this.stopAwaitingRegistration();
    }
    connectedCallback() {
        if (this.name && !getIcon(this.name)) {
            index.forceUpdate(this);
        }
    }
    handleIconRegistered = (event) => {
        if (event.detail === this.name) {
            this.stopAwaitingRegistration();
            index.forceUpdate(this);
        }
    };
    stopAwaitingRegistration() {
        if (this.isAwaitingRegistration) {
            window.removeEventListener(ICON_REGISTERED_EVENT, this.handleIconRegistered);
            this.isAwaitingRegistration = false;
        }
    }
    getSize() {
        if (this.size === 'xs')
            return 24;
        else if (this.size === 'sm')
            return 48;
        else if (this.size === 'md')
            return 64;
        else if (this.size === 'lg')
            return 72;
        else
            return this.size;
    }
    renderSvgNode = (node, i) => {
        return index.h(node.elem, {
            key: i,
            ...node.attrs,
        });
    };
    render() {
        const icon = getIcon(this.name);
        const size = this.getSize();
        if (!icon)
            return null;
        return (index.h("svg", { width: size, height: size, viewBox: icon.attrs.viewBox }, icon.content.map(this.renderSvgNode)));
    }
};

const DEFAULT_TOOLTIP_MAX_WIDTH = 200;
// Focus restored by a closing dialog or menu is not focus-visible, so it does not open the tooltip.
const isKeyboardFocus = (event) => event.target?.matches?.(':focus-visible') ?? false;
const AtTooltip = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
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
    get el() { return index.getElement(this); }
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
        const target = triggerMoveWatch.resolveTriggerTarget(triggerMoveWatch.findSlottedTrigger(this.el, 'tooltip-trigger'));
        if (target === this.describedTriggerEl)
            return;
        this.clearSlottedTriggerDescription();
        if (target) {
            triggerMoveWatch.addIdRef(target, 'aria-describedby', this.popoverId);
            this.describedTriggerEl = target;
        }
    }
    clearSlottedTriggerDescription() {
        if (this.describedTriggerEl) {
            triggerMoveWatch.removeIdRef(this.describedTriggerEl, 'aria-describedby', this.popoverId);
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
            triggerMoveWatch.removeIdRef(element, 'aria-describedby', this.popoverId);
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
            triggerMoveWatch.addIdRef(el, 'aria-describedby', this.popoverId);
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
            const triggerMove = triggerMoveWatch.watchTriggerMove(this.triggerEl, {
                followsScroll: false,
            });
            this.cleanupAutoUpdate = triggerMoveWatch.autoUpdate(this.triggerEl, this.tooltipEl, () => {
                if (this.isOpen && triggerMove.hasMoved()) {
                    // Floating UI schedules its next frame after this callback
                    // returns; closing later lets the cleanup cancel that frame.
                    queueMicrotask(() => this.closeTooltip());
                    return;
                }
                if (this.isOpen) {
                    const placement = this.getFloatingUIPlacement();
                    const strategy = 'fixed';
                    triggerMoveWatch.computePosition(this.triggerEl, this.tooltipEl, {
                        placement,
                        strategy,
                        middleware: [
                            triggerMoveWatch.offset(this.offset ?? 8),
                            triggerMoveWatch.flip({
                                fallbackStrategy: 'bestFit',
                                padding: 8,
                            }),
                            triggerMoveWatch.shift({
                                padding: 8,
                                mainAxis: true,
                                crossAxis: true,
                            }),
                            triggerMoveWatch.size({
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
        return (index.h(index.Host, { key: 'eaba67cd822d0ab07bd2ab0e6ecce81e16b60cdc', class: "relative" }, !this.trigger_id && (index.h("div", { key: '4ca86744594e65a8fec6a645f2648c80b04e86c8', "data-name": "tooltip-trigger", ref: (el) => (this.triggerEl = el), class: this.disabled ? 'contents' : '', onMouseEnter: () => !this.disabled ? this.showHandler() : null, onMouseLeave: () => !this.disabled ? this.hideHandler() : null, onFocusin: (event) => !this.disabled && isKeyboardFocus(event)
                ? this.showHandler()
                : null, onFocusout: () => !this.disabled ? this.hideHandler() : null }, index.h("slot", { key: '6070813d9711c55d033cce7cd5433f0d3d3ffc57', name: "tooltip-trigger" }))), index.h("div", { key: '83ab6af924288a98a5560b9ca17317dd0d095aef', ref: (el) => (this.tooltipEl = el), "data-position": this.position, "data-align": this.align, popover: this.popover_mode, id: this.popoverId, class: "bg-surface-overlay/90 text-foreground-inv pointer-events-none w-fit rounded-md px-[6px] py-[2px] text-sm leading-tight break-words whitespace-normal opacity-0 shadow-md transition-opacity duration-200 ease-out", "data-name": "tooltip-content-wrapper" }, index.h("slot", { key: 'e106035ee900de2b71633b3a7b09f3dfd9138e79' }))));
    }
    static get watchers() { return {
        "trigger_id": [{
                "handleTriggerIdChange": 1
            }],
        "disabled": [{
                "disabledChanged": 0
            }]
    }; }
};

exports.at_icon = AtIcon;
exports.at_tooltip = AtTooltip;
