import { h, Host, } from "@stencil/core";
import { isInDialogStackedAbove } from "../../utils/stacked-dialog";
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
     * Whether pressing Escape dismisses the side panel. For a form holding
     * unsaved input, set `has_unsaved_changes` instead. The close button is
     * unaffected.
     */
    close_esc = true;
    /**
     * Set while the panel holds input the user has not saved. Escape and a
     * click outside then leave the panel open and emit
     * `atuiSidepanelCloseRefused`, where the host opens its discard confirm and
     * closes the panel via `closeSidePanel()` if the user discards. The close
     * button, Cancel and `closeSidePanel()` still close it.
     */
    has_unsaved_changes = false;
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
    /**
     * Emits when the user tries to dismiss the panel with Escape or a click
     * outside and it stays open, because of `has_unsaved_changes`, `close_esc`
     * or `close_backdrop`. `event.detail.reason` names the path. A host guarding
     * unsaved input opens its discard confirm here. Does not bubble, so an
     * outer panel never hears a nested overlay refuse.
     */
    atuiSidepanelCloseRefused;
    get closesOnEsc() {
        return this.close_esc && !this.has_unsaved_changes;
    }
    get closesOnBackdrop() {
        return this.close_backdrop && !this.has_unsaved_changes;
    }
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
     * never closes a modal panel on an Escape it refuses. An Escape that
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
        if (this.closesOnEsc) {
            this.closeSidePanel();
        }
        else {
            this.atuiSidepanelCloseRefused.emit({ reason: 'esc' });
        }
    };
    /**
     * The browser's own Escape handling on a modal panel surfaces as `cancel`
     * and can arrive without a keydown this component sees.
     */
    handleCancel = (event) => {
        event.preventDefault();
        if (!this.isExpanded)
            return;
        if (this.closesOnEsc) {
            this.closeSidePanel();
        }
        else {
            this.atuiSidepanelCloseRefused.emit({ reason: 'esc' });
        }
    };
    offClickHandler(event) {
        if (!this.panelDialog?.open)
            return;
        if (this.triggerEls.some((trigger) => trigger.contains(event.target))) {
            return;
        }
        if (this.sidePanelWrapper?.contains(event.target))
            return;
        if (isInDialogStackedAbove(event.target, this.panelDialog))
            return;
        if (this.closesOnBackdrop) {
            this.handleClose();
        }
        else if (this.backdrop || this.close_backdrop) {
            this.atuiSidepanelCloseRefused.emit({ reason: 'backdrop' });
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
        return (h(Host, { key: '1739c2c167cf3d1ebb537bba0f3f605e2aa94bf4', "data-open": this.isOpen }, h("dialog", { key: '3217dc152557eca0e4768de8d22acacbd9eacbe6', ref: (el) => (this.panelDialog = el), class: `${this.backdrop ? 'backdrop' : ''} position-${this.position}`, onClose: this.handleDialogClose, onCancel: this.handleCancel, onKeyDown: this.handleKeyDown, "aria-label": this.aria_label ?? undefined, "aria-labelledby": this.aria_label ? undefined : this.labelledById }, h("div", { key: '0c7c5b9fe79c3bc6e007562eb854e20cf374249b', "data-scrollable": this.has_scrollbar, "data-open": this.isOpen, "data-has-footer": this.hasFooter ? 'true' : null, class: `container origin-${this.origin} width-${this.size} size-${this.size} position-${this.position}`, ref: (el) => (this.sidePanelWrapper = el), "data-name": "container" }, h("header", { key: '899798cc4ee1183dcd497da830e2d480144b3264', class: "header", "data-name": "header" }, h("div", { key: 'dcd2afc997438fbf2dccef30681203ae1a31fc56' }, h("slot", { key: '925442b198cdb36ef2560062a47c33a6a23113fd', name: "title" }), this.panel_title && (h("h3", { key: '3a0e6988ecbf641f29dba3362d147045bad4c56e', class: "title", id: `${this.panelId}-title` }, this.panel_title)), this.panel_subtitle && (h("p", { key: '48616439740cc90d5cbf95ca3ac65697b21b7af6', class: "subtitle" }, this.panel_subtitle))), h("div", { key: 'c4950b6d661531c2185830dc11dfeed2fcfc970a' }, h("slot", { key: '78503c16bf9f94133706a08271e9c0b398f28d0d', name: "actions" }), this.has_close_button && (h("at-button", { key: '0481ffadcaaeb2fe6662930d8de280f936612a8c', size: "md", type: "secondaryText", "data-name": "panel-close", "aria-label": this.translations?.ATUI?.CLOSE, onClick: this.handleClose }, h("at-icon", { key: '7dc2ca4f97dd0340f30c723c4df27973429c8427', slot: "icon", name: "close" }))))), h("div", { key: '5ef6e0d258490f79c8c9a691cb829be090c60dd5', "data-name": "content", class: `content ${this.padding ? 'padded' : ''}` }, h("slot", { key: '93e0ee7cabc198920b43477f70a7abde897f4227' })), h("div", { key: '26d7050157058fffce83c89eb74a7037d3a80a0f', "data-name": "footer", class: "footer" }, h("slot", { key: 'e40c8320acf6b50b751acc7eaa165dce3565a49b', name: "footer" }))))));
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
                    "text": "Whether pressing Escape dismisses the side panel. For a form holding\nunsaved input, set `has_unsaved_changes` instead. The close button is\nunaffected."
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
                    "text": "Set while the panel holds input the user has not saved. Escape and a\nclick outside then leave the panel open and emit\n`atuiSidepanelCloseRefused`, where the host opens its discard confirm and\ncloses the panel via `closeSidePanel()` if the user discards. The close\nbutton, Cancel and `closeSidePanel()` still close it."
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
            }, {
                "method": "atuiSidepanelCloseRefused",
                "name": "atuiSidepanelCloseRefused",
                "bubbles": false,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emits when the user tries to dismiss the panel with Escape or a click\noutside and it stays open, because of `has_unsaved_changes`, `close_esc`\nor `close_backdrop`. `event.detail.reason` names the path. A host guarding\nunsaved input opens its discard confirm here. Does not bubble, so an\nouter panel never hears a nested overlay refuse."
                },
                "complexType": {
                    "original": "{\n        reason: AtSidePanelCloseRefusedReason;\n    }",
                    "resolved": "{ reason: AtSidePanelCloseRefusedReason; }",
                    "references": {
                        "AtSidePanelCloseRefusedReason": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-side-panel/at-side-panel.tsx",
                            "id": "src/components/at-side-panel/at-side-panel.tsx::AtSidePanelCloseRefusedReason"
                        }
                    }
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
