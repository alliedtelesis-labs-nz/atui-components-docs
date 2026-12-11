'use strict';

var index = require('./index-BKYJP74Y.js');
var classlist = require('./classlist-BPb95vgj.js');
var tabsetIds = require('./tabset-ids-CiHsOlK0.js');

const AtLayout = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * Template used to display content
     */
    template = 'master-detail';
    /**
     * If overflow is allowed on the detail in master-detail
     */
    overflow = true;
    get layoutElement() {
        switch (this.template) {
            case 'master-detail':
                return (index.h("div", { class: "flex h-full flex-grow overflow-hidden", "data-name": "wrapper-master-detail" }, index.h("div", { class: "w-sidebar flex flex-col overflow-hidden" }, index.h("slot", { name: "master" })), index.h("div", { class: `flex flex-grow flex-col ${this.overflow ? 'overflow-auto' : 'overflow-hidden'}` }, index.h("slot", { name: "detail" }))));
            case 'tabset':
                return (index.h("div", { class: "flex w-full flex-col", "data-name": "wrapper-tabset" }, index.h("slot", { name: "tabset-navigation" }), index.h("div", { class: "flex w-full flex-col overflow-auto" }, index.h("slot", { name: "tabset-content" }))));
            case 'content-container':
                return (index.h("div", { class: "flex flex-grow justify-center py-64", "data-name": "wrapper-content-container" }, index.h("div", { class: "flex max-w-3xl flex-grow flex-col" }, index.h("slot", null))));
        }
    }
    render() {
        return index.h(index.Host, { key: '67d4df8cdc0185eb4e73b8963365015a94354832' }, this.layoutElement);
    }
};

const variantsConfig = {
    variants: {
        layout: {
            horizontal: 'inline-block justify-center',
            vertical: 'flex justify-start',
        },
        active: {
            true: '',
            false: 'text-muted hover:text-foreground',
        },
    },
    compoundVariants: [
        {
            layout: 'vertical',
            active: true,
            class: 'bg-active-background text-active-foreground',
        },
        {
            layout: 'horizontal',
            active: true,
            class: 'text-active',
        },
    ],
};
const AtTabTrigger = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * ID of the tab
     */
    tab_id;
    onTabIdChange() {
        if (this.hasLoaded)
            this.syncPanelReference();
    }
    /**
     * Title to be displayed in the tab
     */
    tab_title;
    /**
     * Styling based on the layout of the tabs
     */
    layout = 'horizontal';
    /**
     * Applies styling when active
     */
    is_active;
    /**
     * If true, the tab will fill the parent container's width.
     * Set by parent <at-tabs> to control layout.
     */
    fill = false;
    get el() { return index.getElement(this); }
    hasLoaded = false;
    componentDidLoad() {
        this.hasLoaded = true;
        this.syncPanelReference();
    }
    connectedCallback() {
        if (this.hasLoaded)
            this.syncPanelReference();
    }
    syncPanelReference() {
        const tabset = this.el.closest('at-tabs');
        const hasPanel = !!tabset &&
            Array.from(tabset.querySelectorAll('at-tab-content')).some((panel) => panel.closest('at-tabs') === tabset &&
                panel.tab_id === this.tab_id);
        if (hasPanel) {
            this.el.setAttribute('aria-controls', tabsetIds.tabPanelId(tabset, this.tab_id));
        }
        else {
            this.el.removeAttribute('aria-controls');
        }
    }
    handleKeyDown(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.el.click();
        }
    }
    render() {
        const getClassname = classlist.classlist('group/tab text-button no-underline relative box-border flex cursor-pointer items-center gap-4 overflow-hidden rounded-input border border-solid border-transparent !font-medium capitalize transition-[color,background-color,border-color,box-shadow,fill] duration-150 ease-in-out p-8 outline-none focus-visible:z-20 focus-visible:ring focus-visible:ring-active-glow', variantsConfig);
        const classname = getClassname({
            layout: this.layout,
            active: this.is_active,
        });
        return (index.h(index.Host, { key: '0851527d87444b0e6a542f346e0dd861a606d324', role: "tab", id: tabsetIds.tabTriggerId(this.el.closest('at-tabs'), this.tab_id), tabindex: "0", "aria-selected": this.is_active ? 'true' : 'false', "data-active": this.is_active ? 'true' : 'false', "data-name": `tab-${this.tab_id}`, onKeyDown: (event) => this.handleKeyDown(event), class: `${classname} ${this.fill ? 'flex-1' : ''}` }, this.tab_title, index.h("slot", { key: 'c013c48d5afcebac4db7c22d23a4cd9d9c2f0141' })));
    }
    static get watchers() { return {
        "tab_id": [{
                "onTabIdChange": 1
            }]
    }; }
};

exports.at_layout = AtLayout;
exports.at_tab_trigger = AtTabTrigger;
