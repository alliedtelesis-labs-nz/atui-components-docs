import { Host, h, } from "@stencil/core";
import { countFilterConditions, everyConditionValid, isFilterGroup, flattenSingleChildAndRemoveEmptyGroups, flattenSingleChildGroup, } from "../../../utils/filter-tree.util";
import { filterOperatorLabel } from "../../../utils/filter-labels.util";
import { fetchTranslations } from "../../../utils/translation";
const MAX_GROUP_LEVELS = 3;
const ROW_GRID = 'grid grid-cols-[minmax(200px,1fr)_120px_minmax(200px,1fr)_40px] gap-8';
const LOGICAL_OPERATORS = ['And', 'Or'];
function oppositeOperator(operator) {
    return operator === 'And' ? 'Or' : 'And';
}
export class AtFilterForm {
    /**
     * Configuration for the available filters
     */
    filter_config = [];
    /**
     * Currently active filters to initialize the form with
     */
    active_filters;
    filter_ids = [];
    operator_options = [
        { value: 'is' },
        { value: 'is not' },
        { value: 'contains' },
    ];
    translations;
    el;
    root = {
        id: 'root',
        logical_operator: 'And',
        children: [],
    };
    isFormValid = false;
    /**
     * Used to force re-rendering of the component when filters change
     */
    renderKey = 0;
    nextGroupId = 1;
    /**
     * Event emitted when the user cancels a filter search
     */
    atCancel;
    /**
     * Event emitted with the current filters when the user initiates a filter search
     */
    atSearch;
    async componentWillLoad() {
        this.onFilterConfigChange();
        this.translations = await fetchTranslations(this.el);
    }
    onFilterConfigChange() {
        this.filter_ids = this.filter_config.map((config) => ({
            value: config.id,
            label: config.label || config.id,
        }));
        if (this.active_filters &&
            countFilterConditions(this.active_filters) > 0) {
            this.root = JSON.parse(JSON.stringify(this.active_filters));
        }
        else {
            this.setDefaultFilters();
        }
        this.validateFilters();
    }
    setDefaultFilters() {
        if (!this.filter_ids.length) {
            return;
        }
        this.root = {
            id: 'root',
            logical_operator: 'And',
            children: [this.createFilter()],
        };
    }
    createFilter() {
        const defaultConfig = this.filter_config[0];
        return {
            id: defaultConfig?.id ?? '',
            operator: defaultConfig?.filter_options ? 'is' : 'contains',
            value: '',
            ...(defaultConfig?.filter_options && {
                filter_options: defaultConfig.filter_options,
            }),
        };
    }
    refresh() {
        this.root = { ...this.root };
        this.validateFilters();
    }
    addCondition(group) {
        group.children.push(this.createFilter());
        this.refresh();
    }
    addGroup(parent) {
        parent.children.push({
            id: `group-${this.nextGroupId++}`,
            logical_operator: oppositeOperator(parent.logical_operator),
            children: [this.createFilter(), this.createFilter()],
        });
        this.refresh();
    }
    setGroupOperator(group, operator) {
        group.logical_operator = operator;
        this.refresh();
    }
    clearAll() {
        this.setDefaultFilters();
        this.renderKey++;
        this.validateFilters();
    }
    remove(parent, index) {
        parent.children.splice(index, 1);
        flattenSingleChildAndRemoveEmptyGroups(this.root);
        flattenSingleChildGroup(this.root);
        if (countFilterConditions(this.root) === 0) {
            this.setDefaultFilters();
        }
        else {
            this.refresh();
        }
    }
    getOperatorOptions(filterOptions) {
        const operators = filterOptions
            ? this.operator_options.filter((option) => option.value !== 'contains')
            : this.operator_options;
        return operators.map((option) => ({
            ...option,
            label: filterOperatorLabel(this.translations, option.value),
        }));
    }
    handleFilterIdChange(group, index, event) {
        const filter = group.children[index];
        const selectedFilter = this.filter_config.find((config) => config.id === event.detail);
        const validOperators = this.getOperatorOptions(selectedFilter?.filter_options).map((option) => option.value);
        const currentOperator = filter.operator;
        group.children[index] = {
            ...filter,
            id: event.detail,
            value: '',
            operator: validOperators.includes(currentOperator)
                ? currentOperator
                : validOperators[0],
            filter_options: selectedFilter?.filter_options,
        };
        this.refresh();
    }
    handleOperatorChange(group, index, event) {
        group.children[index].operator = event.detail;
        this.refresh();
    }
    handleValueChange(group, index, event) {
        group.children[index].value = event.detail;
        this.refresh();
    }
    validateFilters() {
        this.isFormValid = everyConditionValid(this.root);
    }
    onCancel() {
        if (this.active_filters &&
            countFilterConditions(this.active_filters) > 0) {
            this.root = JSON.parse(JSON.stringify(this.active_filters));
        }
        else {
            this.setDefaultFilters();
        }
        this.renderKey++;
        this.atCancel.emit();
    }
    attachLabels(node) {
        if (isFilterGroup(node)) {
            return {
                ...node,
                children: node.children.map((child) => this.attachLabels(child)),
            };
        }
        const label = this.filter_ids.find((id) => id.value === node.id)?.label;
        return { ...node, ...(label && { label }) };
    }
    onSearch() {
        const result = this.attachLabels(this.root);
        this.atSearch.emit(result);
    }
    get filterText() {
        return this.translations?.ATUI?.TABLE?.FILTER ?? {};
    }
    renderIconButton(label, dataName, onClick, options = {}) {
        return (h("at-tooltip", { position: "top", class: "h-fit justify-self-center" }, h("at-button", { slot: "tooltip-trigger", type: "secondaryText", size: options.size ?? 'lg', "aria-label": label, disabled: options.disabled, onAtuiClick: onClick, "data-name": dataName }, h("at-icon", { slot: "icon", name: "delete" })), label));
    }
    renderCondition(group, filter, index) {
        return (h("div", { class: `${ROW_GRID} items-end`, "data-name": "filter-condition" }, h("at-select", { placeholder: this.filterText.SELECT_FILTER, value: filter.id, options: this.filter_ids, onAtuiChange: (event) => this.handleFilterIdChange(group, index, event) }), h("at-select", { key: `${index}-${this.renderKey}`, value: filter.operator, placeholder: this.filterText.SELECT_OPERATOR, options: this.getOperatorOptions(filter.filter_options), onAtuiChange: (event) => this.handleOperatorChange(group, index, event) }), filter.filter_options ? (h("at-select", { key: `${index}-${this.renderKey}`, placeholder: this.filterText.SELECT_VALUE, value: filter.value, options: filter.filter_options, onAtuiChange: (event) => this.handleValueChange(group, index, event) })) : (h("at-input", { key: `${index}-${this.renderKey}`, placeholder: this.filterText.ENTER_VALUE, value: filter.value, onAtuiChange: (event) => this.handleValueChange(group, index, event) })), this.renderIconButton(this.filterText.DELETE_CONDITION, 'filter-remove', () => this.remove(group, index), { disabled: countFilterConditions(this.root) === 1 })));
    }
    renderMatchControl(group) {
        return (h("div", { class: "flex flex-row items-center gap-8 text-sm font-medium", "data-name": "filter-group-match" }, this.filterText.MATCH && (h("span", { "aria-hidden": "true" }, this.filterText.MATCH)), h("at-button-group", { "aria-label": this.filterText.MATCH_LABEL, value: group.logical_operator, options: LOGICAL_OPERATORS.map((operator) => ({
                value: operator,
                label: operator === 'And'
                    ? this.filterText.MATCH_ALL
                    : this.filterText.MATCH_ANY,
            })), onAtuiChange: (event) => this.setGroupOperator(group, event.detail), "data-name": "filter-group-operator" }), h("span", { "aria-hidden": "true" }, this.filterText.MATCH_SUFFIX)));
    }
    renderGroupHeader(group, onDelete) {
        const hasOperatorChoice = group.children.length > 1;
        if (!hasOperatorChoice && !onDelete) {
            return null;
        }
        return (h("div", { class: "mb-4 grid grid-cols-[minmax(0,1fr)_40px] items-center gap-8", "data-name": "filter-group-header" }, h("div", null, hasOperatorChoice && this.renderMatchControl(group)), onDelete &&
            this.renderIconButton(this.filterText.DELETE_GROUP, 'filter-group-remove', onDelete, { size: 'md' })));
    }
    renderGroupActions(group, depth) {
        const canNestGroup = depth + 2 <= MAX_GROUP_LEVELS;
        return (h("div", { class: "flex flex-row gap-4 pt-4", "data-name": "filter-group-actions" }, h("at-button", { type: "primaryText", onAtuiClick: () => this.addCondition(group), "data-name": "filter-add-condition" }, h("at-icon", { slot: "icon", name: "add" }), h("span", null, this.filterText.ADD_CONDITION)), h("at-tooltip", { position: "top", disabled: canNestGroup, class: "h-fit" }, h("at-button", { slot: "tooltip-trigger", type: "primaryText", disabled: !canNestGroup, onAtuiClick: () => this.addGroup(group), "data-name": "filter-add-group" }, h("at-icon", { slot: "icon", name: "add" }), h("span", null, this.filterText.ADD_GROUP)), this.filterText.MAX_GROUP_DEPTH)));
    }
    renderGroup(group, depth = 0, onDelete) {
        const isRoot = depth === 0;
        const bgClass = depth % 2 === 1 ? 'bg-surface-foreground' : 'bg-surface-2';
        return (h("div", { class: isRoot
                ? 'flex flex-col gap-4'
                : `border-muted ${bgClass} flex flex-col gap-4 rounded-lg border px-16 py-12`, "data-name": isRoot ? undefined : 'filter-group' }, this.renderGroupHeader(group, onDelete), group.children.flatMap((child, index) => {
            const items = [];
            if (index > 0) {
                items.push(h("div", { class: "text-muted pl-4 text-xs font-medium", "data-name": "filter-group-label" }, group.logical_operator === 'Or'
                    ? this.filterText.JOIN_OR
                    : this.filterText.JOIN_AND));
            }
            items.push(isFilterGroup(child)
                ? this.renderGroup(child, depth + 1, () => this.remove(group, index))
                : this.renderCondition(group, child, index));
            return items;
        }), this.renderGroupActions(group, depth)));
    }
    render() {
        return (h(Host, { key: '6400d822b7b1a407a50b7a254b4276fb5da3af6a', class: "flex flex-col" }, h("div", { key: '2db8ff48b14e955e4bdd476d7f3a0513fd60d599', class: "p-16", "data-name": "filter-form-content" }, this.renderGroup(this.root)), h("div", { key: 'f31613a5076b36edac5ecff9e32e425b22d836b4', class: "border-muted flex flex-row items-center gap-8 border-t p-16", "data-name": "filter-form-actions" }, h("at-button", { key: '9b138c91144a7e0024ebbff40a8276bb921ad380', class: "mr-auto", label: this.filterText.CLEAR_ALL, type: "secondaryText", onAtuiClick: () => this.clearAll(), "data-name": "filter-clear-all" }), h("at-button", { key: 'd31e43d914185f5016a59d7661f0b60abd6564e5', label: this.translations?.ATUI?.CANCEL, type: "secondaryOutline", onAtuiClick: () => this.onCancel() }), h("at-button", { key: '71ff0530fdb0e671ab7105ffb76b736489733ab0', label: this.translations?.ATUI?.SEARCH, type: "primary", disabled: !this.isFormValid, onAtuiClick: () => this.onSearch() }))));
    }
    static get is() { return "at-filter-form"; }
    static get properties() {
        return {
            "filter_config": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "AtIFilter[]",
                    "resolved": "AtIFilter[]",
                    "references": {
                        "AtIFilter": {
                            "location": "import",
                            "path": "../../../types",
                            "id": "src/types/index.ts::AtIFilter",
                            "referenceLocation": "AtIFilter"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Configuration for the available filters"
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            },
            "active_filters": {
                "type": "unknown",
                "mutable": false,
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
                    "text": "Currently active filters to initialize the form with"
                },
                "getter": false,
                "setter": false
            }
        };
    }
    static get states() {
        return {
            "filter_ids": {},
            "operator_options": {},
            "translations": {},
            "root": {},
            "isFormValid": {}
        };
    }
    static get events() {
        return [{
                "method": "atCancel",
                "name": "atCancel",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Event emitted when the user cancels a filter search"
                },
                "complexType": {
                    "original": "null",
                    "resolved": "null",
                    "references": {}
                }
            }, {
                "method": "atSearch",
                "name": "atSearch",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Event emitted with the current filters when the user initiates a filter search"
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
            }];
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "filter_config",
                "methodName": "onFilterConfigChange"
            }, {
                "propName": "active_filters",
                "methodName": "onFilterConfigChange"
            }];
    }
}
