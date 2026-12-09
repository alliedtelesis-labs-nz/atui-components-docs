'use strict';

var index = require('./index-BJPn9LbC.js');
var classlist = require('./classlist-BPb95vgj.js');

const variantsConfig = {
    variants: {
        disabled: {
            false: null,
            true: 'pointer-events-none opacity-30 grayscale-[1]',
        },
        size: {
            sm: 'px-4 py-4',
            md: 'px-8 py-[6px]',
            lg: 'px-8 py-8',
        },
    },
};
const getTreeItemClasses = classlist.classlist('group text-button text-foreground hover:bg-surface-overlay/10 focus-visible:bg-surface-overlay/10 focus-visible:ring-active-glow relative box-border flex w-full cursor-pointer items-center justify-center gap-4 overflow-hidden rounded-[0.3rem] bg-transparent font-medium whitespace-nowrap capitalize transition-[color,background-color,border-color,box-shadow,fill] duration-150 ease-in-out outline-none group-focus:bg-slate-200 focus:outline-none focus-visible:ring', variantsConfig);
const AtTreeItemComponent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atuiClick = index.createEvent(this, "atuiClick", 7);
    }
    /**
     * Size of the button
     */
    size = 'lg';
    /**
     * Label to be displayed within the button
     */
    label;
    /**
     * Defines the indent of the tree item
     */
    depth;
    /**
     * Determines whether to add the arrow indicator icon
     */
    has_children = false;
    /**
     * Determines the direction of the indicator arrow
     */
    selected = false;
    /**
     * When set the button's styling will change and will no longer be interactive
     */
    disabled = false;
    get el() { return index.getElement(this); }
    /**
     * Emits when the button is clicked
     */
    atuiClick;
    isInTree = false;
    connectedCallback() {
        this.isInTree = !!this.el.closest('[role="tree"]');
        if (!this.el.hasAttribute('tabindex')) {
            this.el.tabIndex = 0;
        }
    }
    handleClick(event) {
        if (this.disabled)
            return;
        this.atuiClick.emit({
            originalEvent: event,
            componentType: 'at-tree-item',
            element: this.el,
        });
    }
    handleKeyDown(event) {
        if (event.key === ' ' || event.key === 'Enter') {
            event.preventDefault();
            if (this.disabled)
                return;
            this.atuiClick.emit({
                originalEvent: event,
                componentType: 'at-tree-item',
                element: this.el,
            });
        }
    }
    render() {
        const classname = getTreeItemClasses({
            disabled: this.disabled,
            size: this.size,
        });
        const depth = this.depth ?? 0;
        const hasChildren = !!this.has_children;
        const indent = hasChildren ? `${depth * 20}px` : `${depth * 20 + 20}px`;
        return (index.h(index.Host, { key: 'c26dac925cdf7949a28539e4f3469a50f1d5f3c8', class: classname, role: this.isInTree ? 'treeitem' : 'button', "aria-level": this.isInTree ? depth + 1 : undefined, "aria-expanded": this.has_children
                ? this.selected
                    ? 'true'
                    : 'false'
                : undefined, "aria-disabled": this.disabled, onKeyDown: (event) => this.handleKeyDown(event), onClick: (event) => this.handleClick(event) }, index.h("div", { key: '4cfe604209f6a7dafc2556c5cee0082a37fccc29', class: "z-20 flex h-full w-full items-center justify-between gap-4", style: { paddingLeft: indent } }, index.h("div", { key: '8e8ef34c4dcfca65c2a81aff6f3df7dc146372eb', class: "flex gap-4" }, this.has_children && (index.h("at-icon", { key: '11b4f4d11f4158ccc27f6aec9028bd7351094a86', "data-name": "tree-item-indicator", name: this.selected
                ? 'chevron_down'
                : 'chevron_right' })), this.label && (index.h("span", { key: 'c15e86fdff2267fe662f3ec36f0372c47fa5012d', class: "leading-[16px]", "data-name": "tree-item-label" }, this.label)), index.h("slot", { key: '414293afe42eaad85d4f77389db61971e3c71bdb', name: "label" })), index.h("slot", { key: '33582efa53adaf64cb6cc63490f3a33d5bf70e6e' })), index.h("div", { key: '3c98b8a72469c9dc38a307158a4e9dda33a0fbe1', "data-name": "focus-indicator", role: "presentation", class: "pointer-events-none absolute top-0 left-0 z-10 h-full w-full transition-[color,background-color,border-color,box-shadow,fill] duration-150 ease-in-out" })));
    }
};

exports.at_tree_item = AtTreeItemComponent;
