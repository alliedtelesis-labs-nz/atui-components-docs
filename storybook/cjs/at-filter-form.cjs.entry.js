'use strict';

var index = require('./index-CGs3szDe.js');
var filterTree_util = require('./filter-tree.util-DfYwq3Yg.js');
var filterLabels_util = require('./filter-labels.util-hRidfuwT.js');
var translation = require('./translation-CqbnzICQ.js');

const MAX_GROUP_LEVELS = 3;
const ROW_GRID = 'grid grid-cols-[minmax(200px,1fr)_120px_minmax(200px,1fr)_40px] gap-8';
const LOGICAL_OPERATORS = ['And', 'Or'];
function oppositeOperator(operator) {
    return operator === 'And' ? 'Or' : 'And';
}
const AtFilterForm = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atCancel = index.createEvent(this, "atCancel", 7);
        this.atSearch = index.createEvent(this, "atSearch", 7);
    }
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
    get el() { return index.getElement(this); }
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
        this.translations = await translation.fetchTranslations(this.el);
    }
    onFilterConfigChange() {
        this.filter_ids = this.filter_config.map((config) => ({
            value: config.id,
            label: config.label || config.id,
        }));
        if (this.active_filters &&
            filterTree_util.countFilterConditions(this.active_filters) > 0) {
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
        filterTree_util.flattenSingleChildAndRemoveEmptyGroups(this.root);
        filterTree_util.flattenSingleChildGroup(this.root);
        if (filterTree_util.countFilterConditions(this.root) === 0) {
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
            label: filterLabels_util.filterOperatorLabel(this.translations, option.value),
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
        this.isFormValid = filterTree_util.everyConditionValid(this.root);
    }
    onCancel() {
        if (this.active_filters &&
            filterTree_util.countFilterConditions(this.active_filters) > 0) {
            this.root = JSON.parse(JSON.stringify(this.active_filters));
        }
        else {
            this.setDefaultFilters();
        }
        this.renderKey++;
        this.atCancel.emit();
    }
    attachLabels(node) {
        if (filterTree_util.isFilterGroup(node)) {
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
        return (index.h("at-tooltip", { position: "top", class: "h-fit justify-self-center" }, index.h("at-button", { slot: "tooltip-trigger", type: "secondaryText", size: options.size ?? 'lg', "aria-label": label, disabled: options.disabled, onAtuiClick: onClick, "data-name": dataName }, index.h("at-icon", { slot: "icon", name: "delete" })), label));
    }
    renderCondition(group, filter, index$1) {
        return (index.h("div", { class: `${ROW_GRID} items-end`, "data-name": "filter-condition" }, index.h("at-select", { placeholder: this.filterText.SELECT_FILTER, value: filter.id, options: this.filter_ids, onAtuiChange: (event) => this.handleFilterIdChange(group, index$1, event) }), index.h("at-select", { key: `${index$1}-${this.renderKey}`, value: filter.operator, placeholder: this.filterText.SELECT_OPERATOR, options: this.getOperatorOptions(filter.filter_options), onAtuiChange: (event) => this.handleOperatorChange(group, index$1, event) }), filter.filter_options ? (index.h("at-select", { key: `${index$1}-${this.renderKey}`, placeholder: this.filterText.SELECT_VALUE, value: filter.value, options: filter.filter_options, onAtuiChange: (event) => this.handleValueChange(group, index$1, event) })) : (index.h("at-input", { key: `${index$1}-${this.renderKey}`, placeholder: this.filterText.ENTER_VALUE, value: filter.value, onAtuiChange: (event) => this.handleValueChange(group, index$1, event) })), this.renderIconButton(this.filterText.DELETE_CONDITION, 'filter-remove', () => this.remove(group, index$1), { disabled: filterTree_util.countFilterConditions(this.root) === 1 })));
    }
    renderMatchControl(group) {
        return (index.h("div", { class: "flex flex-row items-center gap-8 text-sm font-medium", "data-name": "filter-group-match" }, this.filterText.MATCH && (index.h("span", { "aria-hidden": "true" }, this.filterText.MATCH)), index.h("at-button-group", { "aria-label": this.filterText.MATCH_LABEL, value: group.logical_operator, options: LOGICAL_OPERATORS.map((operator) => ({
                value: operator,
                label: operator === 'And'
                    ? this.filterText.MATCH_ALL
                    : this.filterText.MATCH_ANY,
            })), onAtuiChange: (event) => this.setGroupOperator(group, event.detail), "data-name": "filter-group-operator" }), index.h("span", { "aria-hidden": "true" }, this.filterText.MATCH_SUFFIX)));
    }
    renderGroupHeader(group, onDelete) {
        const hasOperatorChoice = group.children.length > 1;
        if (!hasOperatorChoice && !onDelete) {
            return null;
        }
        return (index.h("div", { class: "mb-4 grid grid-cols-[minmax(0,1fr)_40px] items-center gap-8", "data-name": "filter-group-header" }, index.h("div", null, hasOperatorChoice && this.renderMatchControl(group)), onDelete &&
            this.renderIconButton(this.filterText.DELETE_GROUP, 'filter-group-remove', onDelete, { size: 'md' })));
    }
    renderGroupActions(group, depth) {
        const canNestGroup = depth + 2 <= MAX_GROUP_LEVELS;
        return (index.h("div", { class: "flex flex-row gap-4 pt-4", "data-name": "filter-group-actions" }, index.h("at-button", { type: "primaryText", onAtuiClick: () => this.addCondition(group), "data-name": "filter-add-condition" }, index.h("at-icon", { slot: "icon", name: "add" }), index.h("span", null, this.filterText.ADD_CONDITION)), index.h("at-tooltip", { position: "top", disabled: canNestGroup, class: "h-fit" }, index.h("at-button", { slot: "tooltip-trigger", type: "primaryText", disabled: !canNestGroup, onAtuiClick: () => this.addGroup(group), "data-name": "filter-add-group" }, index.h("at-icon", { slot: "icon", name: "add" }), index.h("span", null, this.filterText.ADD_GROUP)), this.filterText.MAX_GROUP_DEPTH)));
    }
    renderGroup(group, depth = 0, onDelete) {
        const isRoot = depth === 0;
        const bgClass = depth % 2 === 1 ? 'bg-surface-foreground' : 'bg-surface-2';
        return (index.h("div", { class: isRoot
                ? 'flex flex-col gap-4'
                : `border-muted ${bgClass} flex flex-col gap-4 rounded-lg border px-16 py-12`, "data-name": isRoot ? undefined : 'filter-group' }, this.renderGroupHeader(group, onDelete), group.children.flatMap((child, index$1) => {
            const items = [];
            if (index$1 > 0) {
                items.push(index.h("div", { class: "text-muted pl-4 text-xs font-medium", "data-name": "filter-group-label" }, group.logical_operator === 'Or'
                    ? this.filterText.JOIN_OR
                    : this.filterText.JOIN_AND));
            }
            items.push(filterTree_util.isFilterGroup(child)
                ? this.renderGroup(child, depth + 1, () => this.remove(group, index$1))
                : this.renderCondition(group, child, index$1));
            return items;
        }), this.renderGroupActions(group, depth)));
    }
    render() {
        return (index.h(index.Host, { key: '85ae365bd1f97e3d965f5f1b04b6744aab71129e', class: "flex flex-col" }, index.h("div", { key: '14c1d4885b325ceb4d6207683fcd0df7e819bac7', class: "p-16", "data-name": "filter-form-content" }, this.renderGroup(this.root)), index.h("div", { key: 'e5b17ed3d3ee8eb8ca42237af62f3a57f913e88f', class: "border-muted flex flex-row items-center gap-8 border-t p-16", "data-name": "filter-form-actions" }, index.h("at-button", { key: '9c8aa1de1b27759fed3d5109a0434034cf863e9e', class: "mr-auto", label: this.filterText.CLEAR_ALL, type: "secondaryText", onAtuiClick: () => this.clearAll(), "data-name": "filter-clear-all" }), index.h("at-button", { key: '302969c4f7680e78b0db218084bab0ea649d2913', label: this.translations?.ATUI?.CANCEL, type: "secondaryOutline", onAtuiClick: () => this.onCancel() }), index.h("at-button", { key: 'fd6575c78b3c9a1c6e6b6c9fc0a950a46e739d12', label: this.translations?.ATUI?.SEARCH, type: "primary", disabled: !this.isFormValid, onAtuiClick: () => this.onSearch() }))));
    }
    static get watchers() { return {
        "filter_config": [{
                "onFilterConfigChange": 0
            }],
        "active_filters": [{
                "onFilterConfigChange": 0
            }]
    }; }
};

exports.at_filter_form = AtFilterForm;
