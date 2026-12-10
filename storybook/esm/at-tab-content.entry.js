import { r as registerInstance, c as createEvent, a as getElement, h } from './index-R_CrFXvz.js';

const AtTabContent = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.atuiActivate = createEvent(this, "atuiActivate", 7);
    }
    get el() { return getElement(this); }
    /**
     * ID of the tab
     */
    tab_id;
    /**
     * Determines if the tab content is active
     */
    is_active = false;
    /**
     * True once this panel's tab has been selected at least once. Reflected, and
     * set before at-tabs emits atuiTabChange, so a consumer can defer building
     * expensive panel content until the tab is first opened.
     */
    has_activated = false;
    isActive = false;
    /**
     * Emits this panel's tab_id the first time its tab is selected
     */
    atuiActivate;
    tabSelector;
    componentWillLoad() {
        this.isActive = this.is_active;
        this.has_activated = this.has_activated || this.is_active;
    }
    hasLoaded = false;
    connectedCallback() {
        if (this.hasLoaded) {
            this.attachToTabSelector();
        }
    }
    async componentDidLoad() {
        this.hasLoaded = true;
        await this.attachToTabSelector();
    }
    disconnectedCallback() {
        this.linkTriggers(false);
        this.tabSelector?.removeEventListener('atuiTabChange', this.updateActiveState);
        this.tabSelector = undefined;
    }
    async attachToTabSelector() {
        this.tabSelector = this.el.closest('at-tabs');
        if (!this.tabSelector)
            return;
        this.tabSelector.addEventListener('atuiTabChange', this.updateActiveState);
        this.linkTriggers(true);
        this.setIsActive(await this.tabSelector.getActiveTab());
    }
    linkTriggers(isLinked) {
        if (!this.tabSelector)
            return;
        Array.from(this.tabSelector.querySelectorAll('at-tab-trigger'))
            .filter((trigger) => trigger.closest('at-tabs') === this.tabSelector &&
            trigger.tab_id === this.tab_id)
            .forEach((trigger) => {
            if (isLinked) {
                trigger.setAttribute('aria-controls', `panel-${this.tab_id}`);
            }
            else {
                trigger.removeAttribute('aria-controls');
            }
        });
    }
    handleActivated(isActivated, wasActivated) {
        if (isActivated && !wasActivated) {
            this.atuiActivate.emit(this.tab_id);
        }
    }
    setIsActive(id) {
        this.isActive = id === this.tab_id;
        if (this.isActive) {
            this.has_activated = true;
        }
    }
    updateActiveState = (event) => {
        if (event.target !== this.tabSelector) {
            return;
        }
        this.setIsActive(event.detail);
    };
    render() {
        return (h("div", { key: '4b19df7fb47b52cb09291d536808b19a5c107f8b', class: `${this.isActive ? 'flex flex-col focus-visible:outline-none' : 'hidden'}`, role: "tabpanel", id: `panel-${this.tab_id}`, "aria-labelledby": `tab-${this.tab_id}`, tabIndex: this.isActive ? 0 : -1, "aria-hidden": !this.isActive }, h("slot", { key: '2aedf14b7d3a3a44e641135afab043f13cbc9ff3' })));
    }
    static get watchers() { return {
        "has_activated": [{
                "handleActivated": 1
            }]
    }; }
};

export { AtTabContent as at_tab_content };
