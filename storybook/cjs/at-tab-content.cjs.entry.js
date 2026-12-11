'use strict';

var index = require('./index-BKYJP74Y.js');
var tabsetIds = require('./tabset-ids-CiHsOlK0.js');

const AtTabContent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atuiActivate = index.createEvent(this, "atuiActivate", 7);
    }
    get el() { return index.getElement(this); }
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
                trigger.setAttribute('aria-controls', tabsetIds.tabPanelId(this.tabSelector, this.tab_id));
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
        return (index.h("div", { key: '07c9f626a602403d0c63eb9c5af9c25eb9168b67', class: `${this.isActive ? 'flex flex-col focus-visible:outline-none' : 'hidden'}`, role: "tabpanel", id: tabsetIds.tabPanelId(this.el.closest('at-tabs'), this.tab_id), "aria-labelledby": tabsetIds.tabTriggerId(this.el.closest('at-tabs'), this.tab_id), tabIndex: this.isActive ? 0 : -1, "aria-hidden": !this.isActive }, index.h("slot", { key: '45d07116a1235129afbf36e668677519bbf4a4c7' })));
    }
    static get watchers() { return {
        "has_activated": [{
                "handleActivated": 1
            }]
    }; }
};

exports.at_tab_content = AtTabContent;
