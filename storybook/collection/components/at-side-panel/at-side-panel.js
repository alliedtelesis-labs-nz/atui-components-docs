import { h, Host, } from "@stencil/core";
import { getElementTranslations } from "../../utils/translation";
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
export class AtSidePanelComponent {
    el;
    /**
     * Size of the size panel
     */
    size = 'xs';
    /**
     * Title displayed in the side panel
     */
    panel_title;
    /**
     * Subtitle displayed in the side panel
     */
    panel_subtitle;
    /**
     *  Position of the side panel
     */
    origin = 'right';
    /**
     * Enables scroll overflow on the sidepanel container
     */
    has_scrollbar = true;
    /**
     * Apply or remove padding from the panel content area. Remove it when the
     * slotted content owns its own spacing -- a peek view rendering a page
     * summary usually pads at the page component, and would otherwise be
     * indented twice.
     */
    padding = true;
    /**
     * Displays a close button if set
     */
    has_close_button = true;
    /**
     * Whether the panel overlays the viewport ('fixed', the default) or is
     * positioned relative to its nearest positioned ancestor ('absolute') —
     * e.g. to stay confined to at-sidebar-inset's content region instead of
     * covering the full viewport. An 'absolute' panel always opens
     * non-modally, so with `backdrop` its dim covers only that ancestor and
     * keyboard focus is not trapped inside the panel.
     */
    position = 'fixed';
    /**
     * Whether to show a backdrop behind the panel, prevents any interaction with background UI.
     */
    backdrop = false;
    /**
     * Will close the sidepanel if clicked
     */
    close_backdrop = false;
    /**
     * Whether pressing Escape dismisses the side panel. Set to `false` for a
     * flow that must confirm before closing, such as an unsaved-changes guard.
     * The host then closes it via `closeSidePanel()`. The close button is
     * unaffected.
     */
    close_esc = true;
    /**
     * Target an external element to use as the trigger. When provided, clicking an element wia matching data-sidepanel attribute value will toggle the side panel.
     */
    trigger_id;
    /**
     * Accessible name for the panel. Leave unset when `panel_title` or the
     * `title` slot carries a title; that title is used as the name instead.
     */
    aria_label;
    isExpanded = false;
    labelledById;
    translations;
    isOpen = false;
    hasFooter = false;
    /**
     * Emits an event when the side panel is toggled, with `event.detail` being true if the panel is now open
     */
    atuiSidepanelChange;
    sidePanelWrapper;
    footerObserver;
    panelDialog;
    headerEl = null;
    railEls = new Set();
    providerEl = null;
    confineObserver;
    confinementMutationObserver;
    railMutationObserver;
    hasLoaded = false;
    resolveLoaded;
    /**
     * Settles once the first render has created the dialog. The
     * custom-elements build that the framework wrappers use runs a @Method()
     * as soon as it is called, even before that render, so the methods that
     * act on the dialog wait on this while `hasLoaded` is false.
     */
    loaded = new Promise((resolve) => {
        this.resolveLoaded = resolve;
    });
    panelId = `side-panel-${Math.random().toString(36).substring(2, 11)}`;
    triggerEls = [];
    externalTriggerListeners = [];
    /**
     * Toggles the side panel between open and closed states
     * @returns Promise that resolves when the panel state is toggled
     */
    async toggleSidePanel() {
        if (!this.hasLoaded)
            await this.loaded;
        if (this.isExpanded) {
            await this.closeSidePanel();
        }
        else {
            await this.openSidePanel();
        }
    }
    /**
     * Opens the side panel
     * @returns Promise that resolves when the panel is opened
     */
    async openSidePanel() {
        if (!this.hasLoaded)
            await this.loaded;
        if (this.panelDialog && !this.panelDialog.open) {
            this.resolveLabelledBy();
            // showModal() puts the dialog in the top layer, which ignores every
            // ancestor's positioning and overflow clipping, so a modal panel can
            // never be contained by the frame position="absolute" targets.
            if (this.backdrop === true && this.position !== 'absolute') {
                this.panelDialog.showModal();
            }
            else {
                this.panelDialog.show();
            }
            if (this.backdrop) {
                this.panelDialog.classList.add('backdrop');
            }
            // Use requestAnimationFrame to delay the state change and apply css
            requestAnimationFrame(() => {
                if (!this.panelDialog?.open)
                    return;
                this.isExpanded = true;
                this.isOpen = true;
                this.atuiSidepanelChange.emit(this.isOpen);
            });
        }
    }
    /**
     * Closes the side panel
     * @returns Promise that resolves when the panel is closed
     */
    async closeSidePanel() {
        if (!this.hasLoaded)
            await this.loaded;
        if (this.panelDialog && this.panelDialog.open) {
            this.panelDialog.close();
            this.isExpanded = false;
            this.isOpen = false;
            this.atuiSidepanelChange.emit(this.isOpen);
            this.panelDialog.classList.remove('backdrop');
        }
    }
    resolveLabelledBy() {
        if (this.aria_label) {
            this.labelledById = undefined;
            return;
        }
        if (this.panel_title) {
            this.labelledById = `${this.panelId}-title`;
            return;
        }
        const slottedTitle = this.el.querySelector('[slot="title"]');
        if (!slottedTitle) {
            this.labelledById = undefined;
            return;
        }
        if (!slottedTitle.id) {
            slottedTitle.id = `${this.panelId}-title`;
        }
        this.labelledById = slottedTitle.id;
    }
    /**
     * Getter method for the open state of the side panel
     * @returns The current open state of the side panel
     */
    async getIsOpen() {
        return this.isOpen;
    }
    handleClose = () => {
        this.closeSidePanel();
    };
    handleDialogClose = (event) => {
        event.preventDefault();
        if (this.isExpanded) {
            this.closeSidePanel();
        }
    };
    /**
     * `preventDefault()` runs whether or not the panel closes, so the browser
     * never closes a modal panel behind `close_esc={false}`. An Escape that
     * arrives already `defaultPrevented` was spent by an inner layer (an open
     * menu, tooltip or dialog) dismissing itself.
     */
    handleKeyDown = (event) => {
        if (event.key !== 'Escape' ||
            !this.isExpanded ||
            event.defaultPrevented) {
            return;
        }
        event.preventDefault();
        if (this.close_esc) {
            this.closeSidePanel();
        }
    };
    /**
     * The browser's own Escape handling on a modal panel surfaces as `cancel`
     * and can arrive without a keydown this component sees.
     */
    handleCancel = (event) => {
        event.preventDefault();
        if (this.close_esc && this.isExpanded) {
            this.closeSidePanel();
        }
    };
    offClickHandler(event) {
        if (!this.close_backdrop || !this.panelDialog?.open)
            return;
        if (this.triggerEls.some((trigger) => trigger.contains(event.target))) {
            return;
        }
        if (!this.sidePanelWrapper?.contains(event.target)) {
            this.handleClose();
        }
    }
    componentWillLoad() {
        this.translations = getElementTranslations(this.el);
    }
    async componentDidLoad() {
        this.observeFooter();
        if (this.needsConfinement) {
            this.setupConfinement();
        }
        this.hasLoaded = true;
        this.resolveLoaded();
        this.attachExternalTriggers();
    }
    observeFooter() {
        this.syncHasFooter();
        this.footerObserver?.disconnect();
        this.footerObserver = new MutationObserver(() => this.syncHasFooter());
        this.footerObserver.observe(this.el, {
            childList: true,
            subtree: true,
        });
    }
    attachExternalTriggers() {
        this.cleanupExternalTriggerListeners();
        if (this.trigger_id) {
            this.triggerEls = Array.from(document.querySelectorAll(`[data-sidepanel="${this.trigger_id}"]`));
            if (this.triggerEls.length === 0) {
                console.warn(`at-side-panel: No elements found with data-sidepanel="${this.trigger_id}"`);
                return;
            }
            this.setupExternalTriggerListeners();
        }
    }
    connectedCallback() {
        if (!this.hasLoaded)
            return;
        this.observeFooter();
        this.attachExternalTriggers();
        if (this.needsConfinement) {
            this.setupConfinement();
        }
    }
    disconnectedCallback() {
        this.cleanupExternalTriggerListeners();
        this.footerObserver?.disconnect();
        this.teardownConfinement();
    }
    get needsConfinement() {
        return (this.position === 'fixed' && !!this.el.closest('at-sidebar-inset'));
    }
    /**
     * The footer drives layout (the content stops stretching once there is a
     * footer to sit under it), and `:has()` cannot see the slot reliably once
     * Stencil has relocated slotted nodes - so the state is resolved here.
     */
    syncHasFooter() {
        this.hasFooter = !!this.el.querySelector('[slot="footer"]');
    }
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
    setupConfinement() {
        this.teardownConfinement();
        this.confineObserver = new ResizeObserver(() => this.updateConfinementOffsets());
        this.watchProviderRails();
        this.resolveConfinementTargets();
    }
    teardownConfinement() {
        this.confineObserver?.disconnect();
        this.confinementMutationObserver?.disconnect();
        this.railMutationObserver?.disconnect();
        this.confineObserver = undefined;
        this.confinementMutationObserver = undefined;
        this.railMutationObserver = undefined;
        this.headerEl = null;
        this.providerEl = null;
        this.railEls = new Set();
    }
    watchProviderRails() {
        this.providerEl = this.el.closest('at-sidebar-provider');
        if (!this.providerEl)
            return;
        this.confineObserver.observe(this.providerEl);
        this.railMutationObserver = new MutationObserver(() => {
            if (this.syncRails())
                this.updateConfinementOffsets();
        });
        this.railMutationObserver.observe(this.providerEl, { childList: true });
    }
    findRails() {
        // `side` is not reflected, so a framework property binding leaves no
        // `side` attribute; at-sidebar renders `data-side` either way.
        const selector = `at-sidebar[data-side="${this.origin}"]`;
        if (!this.providerEl) {
            const rail = document.querySelector(selector);
            return rail ? [rail] : [];
        }
        const providerRails = Array.from(this.providerEl.querySelectorAll(':scope > at-sidebar'));
        providerRails.forEach((rail) => this.railMutationObserver?.observe(rail, {
            attributeFilter: ['data-side'],
        }));
        return providerRails.filter((rail) => rail.dataset.side === this.origin);
    }
    syncRails() {
        const rails = new Set(this.findRails());
        const unchanged = rails.size === this.railEls.size &&
            Array.from(rails).every((rail) => this.railEls.has(rail));
        if (unchanged)
            return false;
        this.railEls.forEach((rail) => {
            if (!rails.has(rail))
                this.confineObserver?.unobserve(rail);
        });
        rails.forEach((rail) => {
            if (!this.railEls.has(rail))
                this.confineObserver?.observe(rail);
        });
        this.railEls = rails;
        return true;
    }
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
    resolveConfinementTargets() {
        if (!this.headerEl) {
            const header = document.querySelector('at-header');
            if (header) {
                this.headerEl = header;
                this.confineObserver?.observe(this.headerEl);
            }
        }
        if (this.railEls.size === 0) {
            this.syncRails();
        }
        const railsWatched = !!this.providerEl || this.railEls.size > 0;
        if (this.headerEl && railsWatched) {
            this.confinementMutationObserver?.disconnect();
            this.confinementMutationObserver = undefined;
        }
        else if (!this.confinementMutationObserver) {
            this.confinementMutationObserver = new MutationObserver(() => this.resolveConfinementTargets());
            this.confinementMutationObserver.observe(document.body, {
                childList: true,
                subtree: true,
            });
        }
        this.updateConfinementOffsets();
    }
    updateConfinementOffsets() {
        const topOffset = this.headerEl?.getBoundingClientRect().height ?? 0;
        const railOffset = this.measureRailOffset();
        this.el.style.setProperty('--at-side-panel-confine-top', `${topOffset}px`);
        this.el.style.setProperty(this.origin === 'left'
            ? '--at-side-panel-confine-left'
            : '--at-side-panel-confine-right', `${railOffset}px`);
    }
    measureRailOffset() {
        const rects = Array.from(this.railEls, (rail) => rail.getBoundingClientRect()).filter((rect) => rect.width > 0 || rect.height > 0);
        if (rects.length === 0)
            return 0;
        if (this.origin === 'left') {
            return Math.max(0, ...rects.map((rect) => rect.right));
        }
        const innermostRailLeft = Math.min(...rects.map((rect) => rect.left));
        return Math.max(0, document.documentElement.clientWidth - innermostRailLeft);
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
            await this.toggleSidePanel();
        };
        const keydownHandler = async (event) => {
            switch (event.key) {
                case 'Enter':
                case ' ':
                    event.preventDefault();
                    await this.toggleSidePanel();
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
        return (h(Host, { key: '335c0ca37287ca11e96768502a463a6a6e5cdd7d', "data-open": this.isOpen }, h("dialog", { key: 'f0f75e218d594fd95e45be9235285c797626ed81', ref: (el) => (this.panelDialog = el), class: `${this.backdrop ? 'backdrop' : ''} position-${this.position}`, onClose: this.handleDialogClose, onCancel: this.handleCancel, onKeyDown: this.handleKeyDown, "aria-label": this.aria_label ?? undefined, "aria-labelledby": this.aria_label ? undefined : this.labelledById }, h("div", { key: 'dd23704dce32ad2a0eb576459e5bcccb01110195', "data-scrollable": this.has_scrollbar, "data-open": this.isOpen, "data-has-footer": this.hasFooter ? 'true' : null, class: `container origin-${this.origin} width-${this.size} size-${this.size} position-${this.position}`, ref: (el) => (this.sidePanelWrapper = el), "data-name": "container" }, h("header", { key: '3898234e4d660d95c57d53dc4da0e63d5996df65', class: "header", "data-name": "header" }, h("div", { key: 'cad53d5cf62396cfde625f0ad4e59226f2258be6' }, h("slot", { key: '8016683ce1d002df5d141593f8c327746dec523c', name: "title" }), this.panel_title && (h("h3", { key: 'd31b35201b594c45507ff7366a935a3fbeedf79c', class: "title", id: `${this.panelId}-title` }, this.panel_title)), this.panel_subtitle && (h("p", { key: '2c9c72889dcc529d100d2e5008f6a5a8d63061c0', class: "subtitle" }, this.panel_subtitle))), h("div", { key: '820cbe383b9770b61e982cc442c7803c482066ff' }, h("slot", { key: '99b0845426ef1c6ed5cdc540bafcd6693c024545', name: "actions" }), this.has_close_button && (h("at-button", { key: '85f3fa64ac68527eecccde34082eddc92cf8063e', size: "md", type: "secondaryText", "data-name": "panel-close", "aria-label": this.translations?.ATUI?.CLOSE, onClick: this.handleClose }, h("at-icon", { key: '17cfe5a446898e890d64f1b9b4875ae4dad6855d', slot: "icon", name: "close" }))))), h("div", { key: '1ec4d1f4cbcaca12a9c16b43126770b2155dc1c4', "data-name": "content", class: `content ${this.padding ? 'padded' : ''}` }, h("slot", { key: 'a3814eda536ebf333e4914e1be29e5e9b4f3ad67' })), h("div", { key: 'f35539d622e6e2c04bbdcce6a8a854def497f04c', "data-name": "footer", class: "footer" }, h("slot", { key: '1c80b08be2bc041e84fa49165ef9d0269e350cfc', name: "footer" }))))));
    }
    static get is() { return "at-side-panel"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["at-side-panel.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["at-side-panel.css"]
        };
    }
    static get properties() {
        return {
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtSidePanelSize",
                    "resolved": "\"lg\" | \"md\" | \"sm\" | \"xl\" | \"xs\"",
                    "references": {
                        "AtSidePanelSize": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-side-panel/at-side-panel.tsx",
                            "id": "src/components/at-side-panel/at-side-panel.tsx::AtSidePanelSize"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Size of the size panel"
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "size",
                "defaultValue": "'xs'"
            },
            "panel_title": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Title displayed in the side panel"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "panel_title"
            },
            "panel_subtitle": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Subtitle displayed in the side panel"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "panel_subtitle"
            },
            "origin": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtSidePanelDirection",
                    "resolved": "\"left\" | \"right\"",
                    "references": {
                        "AtSidePanelDirection": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-side-panel/at-side-panel.tsx",
                            "id": "src/components/at-side-panel/at-side-panel.tsx::AtSidePanelDirection"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Position of the side panel"
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "origin",
                "defaultValue": "'right'"
            },
            "has_scrollbar": {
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
                    "text": "Enables scroll overflow on the sidepanel container"
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "has_scrollbar",
                "defaultValue": "true"
            },
            "padding": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Apply or remove padding from the panel content area. Remove it when the\nslotted content owns its own spacing -- a peek view rendering a page\nsummary usually pads at the page component, and would otherwise be\nindented twice."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "padding",
                "defaultValue": "true"
            },
            "has_close_button": {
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
                    "text": "Displays a close button if set"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "has_close_button",
                "defaultValue": "true"
            },
            "position": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtSidePanelPosition",
                    "resolved": "\"absolute\" | \"fixed\"",
                    "references": {
                        "AtSidePanelPosition": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-side-panel/at-side-panel.tsx",
                            "id": "src/components/at-side-panel/at-side-panel.tsx::AtSidePanelPosition"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Whether the panel overlays the viewport ('fixed', the default) or is\npositioned relative to its nearest positioned ancestor ('absolute') \u2014\ne.g. to stay confined to at-sidebar-inset's content region instead of\ncovering the full viewport. An 'absolute' panel always opens\nnon-modally, so with `backdrop` its dim covers only that ancestor and\nkeyboard focus is not trapped inside the panel."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "position",
                "defaultValue": "'fixed'"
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
                "defaultValue": "false"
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
                    "text": "Will close the sidepanel if clicked"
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
                    "text": "Whether pressing Escape dismisses the side panel. Set to `false` for a\nflow that must confirm before closing, such as an unsaved-changes guard.\nThe host then closes it via `closeSidePanel()`. The close button is\nunaffected."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "close_esc",
                "defaultValue": "true"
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
                    "text": "Target an external element to use as the trigger. When provided, clicking an element wia matching data-sidepanel attribute value will toggle the side panel."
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
                    "text": "Accessible name for the panel. Leave unset when `panel_title` or the\n`title` slot carries a title; that title is used as the name instead."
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
            "isExpanded": {},
            "labelledById": {},
            "translations": {},
            "isOpen": {},
            "hasFooter": {}
        };
    }
    static get events() {
        return [{
                "method": "atuiSidepanelChange",
                "name": "atuiSidepanelChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emits an event when the side panel is toggled, with `event.detail` being true if the panel is now open"
                },
                "complexType": {
                    "original": "any",
                    "resolved": "any",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "toggleSidePanel": {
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
                    "text": "Toggles the side panel between open and closed states",
                    "tags": [{
                            "name": "returns",
                            "text": "Promise that resolves when the panel state is toggled"
                        }]
                }
            },
            "openSidePanel": {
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
                    "text": "Opens the side panel",
                    "tags": [{
                            "name": "returns",
                            "text": "Promise that resolves when the panel is opened"
                        }]
                }
            },
            "closeSidePanel": {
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
                    "text": "Closes the side panel",
                    "tags": [{
                            "name": "returns",
                            "text": "Promise that resolves when the panel is closed"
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
                    "text": "Getter method for the open state of the side panel",
                    "tags": [{
                            "name": "returns",
                            "text": "The current open state of the side panel"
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
