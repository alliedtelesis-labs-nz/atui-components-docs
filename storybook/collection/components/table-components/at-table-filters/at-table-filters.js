import { h, Host, } from "@stencil/core";
import { flattenFilterConditions, isFilterGroup, removeFilterCondition, } from "../../../utils/filter-tree.util";
import { filterConditionLabel, filterLogicalOperatorLabel, } from "../../../utils/filter-labels.util";
import { fetchTranslations } from "../../../utils/translation";
/**
 * @category Data Tables
 * @description Displays the active table filters as a removable chip list, showing And/Or logical operators and grouping nested filters.
 * @dependency at-badge
 */
export class AtTableFilters {
    /**
     * The active filters to display as a removable chip list, grouped with And/Or operators and nested subgroups.
     */
    filters;
    /**
     * Emits the remaining filters whenever a chip is removed or all are cleared.
     */
    atChange;
    /**
     * Emits the clicked filter condition when a chip is clicked (excluding its remove button).
     */
    atFilterClick;
    translations;
    el;
    async componentWillLoad() {
        this.translations = await fetchTranslations(this.el);
    }
    chipLabel(filter) {
        return filterConditionLabel(this.translations, filter);
    }
    groupBackground(depth) {
        return depth % 2 === 0 ? 'bg-surface-0' : 'bg-surface-1';
    }
    hasValidCondition(node) {
        return isFilterGroup(node)
            ? node.children.some((child) => this.hasValidCondition(child))
            : !!(node.id && node.value);
    }
    removeCondition(condition) {
        const filters = this.filters;
        removeFilterCondition(filters, condition);
        this.filters = { ...filters };
        this.atChange.emit(this.filters);
    }
    clearAll = () => {
        const filters = this.filters;
        flattenFilterConditions(filters)
            .filter((condition) => condition.id && condition.value)
            .forEach((condition) => removeFilterCondition(filters, condition));
        this.filters = { ...filters };
        this.atChange.emit(this.filters);
    };
    renderConditionChip(filter) {
        const label = this.chipLabel(filter);
        return (h("at-badge", { class: "border-active-accent flex max-w-full min-w-0 cursor-pointer items-center gap-4 text-center [&_[data-name=badge-label]]:truncate", rounded: true, "data-name": "filter-chip", label: label, title: label, role: "button", tabindex: "0", "aria-label": `Edit ${label}`, onClick: () => this.atFilterClick.emit(filter), onKeyDown: (event) => {
                if (event.target !== event.currentTarget)
                    return;
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    this.atFilterClick.emit(filter);
                }
            } }, h("button", { type: "button", class: "text-foreground/40 hover:text-foreground inline-flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 transition-[color,background-color,border-color,box-shadow,fill] duration-150 ease-in-out", "data-name": "filter-chip-remove", "aria-label": `Remove ${label}`, onClick: (event) => {
                event.stopPropagation();
                this.removeCondition(filter);
            } }, h("at-icon", { name: "cancel" }))));
    }
    renderGroupChips(group, depth = 0) {
        const children = group.children.filter((child) => this.hasValidCondition(child));
        const bgClass = this.groupBackground(depth);
        return children.flatMap((child, index) => {
            const items = [];
            if (index > 0) {
                items.push(h("span", { class: "text-muted text-xs font-semibold", "data-name": "filter-chip-operator" }, filterLogicalOperatorLabel(this.translations, group.logical_operator)));
            }
            items.push(isFilterGroup(child) ? (h("span", { class: `rounded-badge flex max-w-full min-w-0 flex-wrap items-center gap-4 p-2 ${bgClass}`, "data-name": "filter-chip-group" }, this.renderGroupChips(child, depth + 1))) : (this.renderConditionChip(child)));
            return items;
        });
    }
    render() {
        if (!this.filters || !this.hasValidCondition(this.filters)) {
            return h(Host, null);
        }
        const conditionCount = flattenFilterConditions(this.filters).filter((condition) => condition.id && condition.value).length;
        return (h(Host, { class: "flex min-w-0 items-start gap-8" }, h("div", { class: "flex h-full min-w-0 flex-wrap items-center gap-4", "data-name": "filter-chip-list" }, this.renderGroupChips(this.filters), conditionCount > 1 && (h("at-button", { size: "sm", type: "secondaryText", "data-name": "clear-all", "aria-label": "Clear all chips", onAtuiClick: () => this.clearAll() }, h("at-icon", { slot: "icon", name: "backspace" }))))));
    }
    static get is() { return "at-table-filters"; }
    static get properties() {
        return {
            "filters": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "AtIFilterGroup",
                    "resolved": "AtIFilterGroup",
                    "references": {
                        "AtIFilterGroup": {
                            "location": "import",
                            "path": "../../../types",
                            "id": "src/types/index.ts::AtIFilterGroup",
                            "referenceLocation": "AtIFilterGroup"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "The active filters to display as a removable chip list, grouped with And/Or operators and nested subgroups."
                },
                "getter": false,
                "setter": false
            }
        };
    }
    static get states() {
        return {
            "translations": {}
        };
    }
    static get events() {
        return [{
                "method": "atChange",
                "name": "atChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emits the remaining filters whenever a chip is removed or all are cleared."
                },
                "complexType": {
                    "original": "AtIFilterGroup",
                    "resolved": "AtIFilterGroup",
                    "references": {
                        "AtIFilterGroup": {
                            "location": "import",
                            "path": "../../../types",
                            "id": "src/types/index.ts::AtIFilterGroup",
                            "referenceLocation": "AtIFilterGroup"
                        }
                    }
                }
            }, {
                "method": "atFilterClick",
                "name": "atFilterClick",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emits the clicked filter condition when a chip is clicked (excluding its remove button)."
                },
                "complexType": {
                    "original": "AtIFilter",
                    "resolved": "AtIFilter",
                    "references": {
                        "AtIFilter": {
                            "location": "import",
                            "path": "../../../types",
                            "id": "src/types/index.ts::AtIFilter",
                            "referenceLocation": "AtIFilter"
                        }
                    }
                }
            }];
    }
    static get elementRef() { return "el"; }
}
