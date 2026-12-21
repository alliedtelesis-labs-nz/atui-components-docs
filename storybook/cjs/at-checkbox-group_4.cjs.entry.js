'use strict';

var index = require('./index-C2gKiVsd.js');
var describedBy = require('./described-by-DvQTua3Z.js');
var classlist = require('./classlist-BPb95vgj.js');
var slottedLabelId = require('./slotted-label-id-D9J5SVli.js');
var translation = require('./translation-BK2ckr2f.js');
var agGridColumnId = require('./ag-grid-column-id-DxporS6H.js');
var index$1 = require('./index-CmXMuEr6.js');
var atCheckboxCell_entry = require('./at-checkbox-cell.cjs.entry.js');
var atRadioCell_entry = require('./at-radio-cell.cjs.entry.js');
var atTextBadgeCell_entry = require('./at-text-badge-cell.cjs.entry.js');
var atHealthDotCell_entry = require('./at-health-dot-cell.cjs.entry.js');
var atRelativeDatetimeCell_entry = require('./at-relative-datetime-cell.cjs.entry.js');
var atTextCell_entry = require('./at-text-cell.cjs.entry.js');
var atTextStatusCell_entry = require('./at-text-status-cell.cjs.entry.js');
var atCheckboxHeader_entry = require('./at-checkbox-header.cjs.entry.js');
var atTextIconCell_entry = require('./at-text-icon-cell.cjs.entry.js');
var atTitleSubtitleDateCell_entry = require('./at-title-subtitle-date-cell.cjs.entry.js');
var atTitleSubtitleCell_entry = require('./at-title-subtitle-cell.cjs.entry.js');
var atEditTextCell_entry = require('./at-edit-text-cell.cjs.entry.js');
var atChipListCell_entry = require('./at-chip-list-cell.cjs.entry.js');
var atToggleCell_entry = require('./at-toggle-cell.cjs.entry.js');
var atMultiBtnCell_entry = require('./at-multi-btn-cell.cjs.entry.js');
var atColorStatusCell_entry = require('./at-color-status-cell.cjs.entry.js');
var atTextImageCell_entry = require('./at-text-image-cell.cjs.entry.js');
var atMenuCell_entry = require('./at-menu-cell.cjs.entry.js');
var atProgressBarCell_entry = require('./at-progress-bar-cell.cjs.entry.js');
var atBadgeCountCell_entry = require('./at-badge-count-cell.cjs.entry.js');
var atSignalStrengthCell_entry = require('./at-signal-strength-cell.cjs.entry.js');
require('./time-date-presentation.util-CBDuvYdu.js');
require('./at-time-date.util-6Fmc04Ie.js');
require('./date-DDRmOnS1.js');
require('./relative-time-label-Cl44YHvZ.js');
require('./signal-strength-CunZSyq8.js');
require('./link-cell-classes-B8BItcUk.js');

const layoutVariantsConfig = {
    variants: {
        layout: {
            column: 'flex flex-col gap-4',
            row: 'flex',
            grid: 'grid grid-cols-3',
        },
    },
};
const AtCheckboxGroup = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atuiChange = index.createEvent(this, "atuiChange", 7);
    }
    /**
     * Label of the checkbox group.
     */
    label;
    /**
     * Info icon with detailed tooltip description. Displayed at right of label.
     */
    info_text;
    /**
     * Hint to be placed below the label
     */
    hint_text;
    /**
     * Displayed when the input is invalid
     */
    error_text;
    /**
     * Disables interaction with the checkbox
     */
    disabled;
    syncSlottedDisabled() {
        if (this.options)
            return;
        this.el
            ?.querySelectorAll('at-checkbox')
            .forEach((checkboxEl) => {
            checkboxEl.disabled = this.disabled;
        });
    }
    /**
     * Shows the error text
     */
    invalid;
    /**
     * Adds a required * to the label
     */
    required;
    /**
     * Options displayed in the checkbox group.
     */
    options;
    updateSelected() {
        if (!this.options)
            return;
        const current = this.value ?? [];
        const next = this.options.reduce((selected, option) => {
            if (option.checked === true && !selected.includes(option.value)) {
                return [...selected, option.value];
            }
            if (option.checked === false && selected.includes(option.value)) {
                return selected.filter((value) => value !== option.value);
            }
            return selected;
        }, current);
        if (next !== current) {
            this.value = next;
        }
    }
    /**
     * Sets the layout of the checkbox-group
     */
    layout = 'column';
    /**
     * A list of strings, containing the Id's of the currently selected checkboxes
     */
    value = [];
    get el() { return index.getElement(this); }
    onValueChange() {
        if (!this.options) {
            this.syncSlottedChecked();
        }
    }
    /**
     * Emits an event containing the 'selected' prop when changed
     */
    atuiChange;
    hasLoaded = false;
    slottedCheckboxObserver = new MutationObserver((mutations) => {
        if (this.options)
            return;
        const addedCheckbox = mutations.some((mutation) => Array.from(mutation.addedNodes).some((node) => node instanceof HTMLElement &&
            (node.matches('at-checkbox') ||
                node.querySelector('at-checkbox') !== null)));
        if (addedCheckbox) {
            this.syncSlottedDisabled();
            this.syncSlottedChecked();
        }
    });
    connectedCallback() {
        if (this.hasLoaded)
            this.observeSlottedCheckboxes();
    }
    checkboxGroupId = `checkbox-group-${Math.random().toString(36).substring(2, 11)}`;
    slottedLabelId;
    componentWillRender() {
        this.slottedLabelId = slottedLabelId.slottedLabelId(this.el, `${this.checkboxGroupId}-slotted-label`);
    }
    componentDidLoad() {
        this.hasLoaded = true;
        this.observeSlottedCheckboxes();
        if (!this.options) {
            requestAnimationFrame(() => {
                this.syncSlottedDisabled();
                this.syncSlottedChecked();
            });
        }
    }
    disconnectedCallback() {
        this.slottedCheckboxObserver.disconnect();
    }
    onSlottedCheckboxChange(event) {
        if (this.options)
            return;
        const target = event.target;
        if (target === this.el || target.tagName !== 'AT-CHECKBOX')
            return;
        this.handleChange(event, target.value);
    }
    observeSlottedCheckboxes() {
        this.slottedCheckboxObserver.observe(this.el, {
            childList: true,
            subtree: true,
        });
    }
    syncSlottedChecked() {
        this.el
            ?.querySelectorAll('at-checkbox')
            .forEach((checkboxEl) => {
            checkboxEl.checked =
                this.value?.includes(checkboxEl.value) ?? false;
        });
    }
    renderOptions() {
        const selected = this.value ?? [];
        return this.options.map((option) => (index.h("div", { class: "flex" }, index.h("at-checkbox", { value: option.value, label: option.label, hint_text: option.hint_text, checked: selected.includes(option.value), disabled: this.disabled, onAtuiChange: (event) => this.handleChange(event, option.value) }))));
    }
    handleChange(event, checkboxValue) {
        event.stopPropagation();
        const isChecked = event.detail;
        const current = this.value ?? [];
        if (isChecked && !current.includes(checkboxValue)) {
            this.value = [...current, checkboxValue];
        }
        else if (!isChecked) {
            this.value = current.filter((v) => v !== checkboxValue);
        }
        this.atuiChange.emit(this.value);
    }
    render() {
        const getLayoutClassname = classlist.classlist('gap-4 rounded-lg bg-surface-background p-4 [&_at-checkbox]:w-full', layoutVariantsConfig);
        const classname = getLayoutClassname({
            layout: this.layout,
        });
        return (index.h(index.Host, { key: 'd25e752e9970afe3ab2af7c7f423970f03a55e4e', role: "group", "aria-describedby": describedBy.describedBy(this.hint_text && `${this.checkboxGroupId}-hint`, this.error_text &&
                this.invalid &&
                `${this.checkboxGroupId}-error`), "aria-label": this.label, "aria-labelledby": this.label ? undefined : this.slottedLabelId, "aria-description": this.info_text, class: "flex w-full flex-col" }, index.h("div", { key: '475a8b736955c427192388785f85b613c0369fb2', class: "mb-4 flex flex-col empty:hidden" }, index.h("slot", { key: '0b7043b6cf38b82b1d5f435a2679baaedc418d26', name: "label" }), (this.label || this.required || this.info_text) && (index.h("at-form-label", { key: '2e27d7f7015c28eb4d16bfc1bd4aac12ede4e491', label: this.label, required: this.required, info_text: this.info_text })), this.hint_text && (index.h("span", { key: 'a356a1d85c22dbeb4e697d5857b8f46efa769eb0', class: "text-muted inline-block text-xs leading-tight", id: `${this.checkboxGroupId}-hint`, "data-name": "checkbox-group-hint" }, this.hint_text))), index.h("div", { key: 'f1da53667701d4919a6bd139e0fe52f0cc047801', class: classname, "data-name": "checkbox-group-options" }, index.h("slot", { key: 'b37f92d39cd594bcfbe18f24c5fd9d0beb83cdd6' }), this.options && this.renderOptions()), this.error_text && this.invalid && (index.h("span", { key: '4f37bd544c4de4aa69f2cc1ad36678aeacf8d412', class: "text-error text-xs leading-tight", id: `${this.checkboxGroupId}-error`, "data-name": "checkbox-group-error-text" }, this.error_text))));
    }
    static get watchers() { return {
        "disabled": [{
                "syncSlottedDisabled": 1
            }],
        "options": [{
                "updateSelected": 1
            }],
        "value": [{
                "onValueChange": 1
            }]
    }; }
};

const AtColumnManagerComponent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atChange = index.createEvent(this, "atChange", 7);
    }
    /**
     * Column definitions used in your at-table
     */
    col_defs;
    get el() { return index.getElement(this); }
    translations;
    checkedColumns = [];
    componentWillLoad() {
        this.translations = translation.getElementTranslations(this.el);
        this.initializeCheckedColumns();
    }
    colDefsChanged() {
        this.initializeCheckedColumns();
    }
    initializeCheckedColumns() {
        if (this.col_defs) {
            this.checkedColumns = this.col_defs
                .filter((colDef) => colDef.hide !== true)
                .map(agGridColumnId.agGridColumnId);
        }
    }
    /**
     * Custom event used by at-table-actions to perform ag-grid logic
     *
     * Emitted when checkbox is clicked
     */
    atChange;
    changeHandler(event) {
        const selectedColumns = event.detail || [];
        const previousColumns = new Set(this.checkedColumns);
        const currentColumns = new Set(selectedColumns);
        selectedColumns.forEach((columnId) => {
            if (!previousColumns.has(columnId)) {
                this.atChange.emit({
                    id: columnId,
                    checked: true,
                });
            }
        });
        Array.from(previousColumns).forEach((columnId) => {
            if (!currentColumns.has(columnId)) {
                this.atChange.emit({
                    id: columnId,
                    checked: false,
                });
            }
        });
        this.checkedColumns = selectedColumns;
    }
    render() {
        return (index.h("at-menu", { key: 'e63dcde644041779c8d4f66bf499a65560f29106', autoclose: false, width: "fit-content", position: "bottom", align: "end" }, index.h("div", { key: '569b5ea2ec8d5718fd0e1797cfeacb429ab9d3df', slot: "menu-trigger" }, index.h("at-tooltip", { key: 'b1a1058ebe7ec07e5d4f438d9ffcc73cb3634896', position: "top" }, index.h("at-button", { key: '45bf00bacab0c243563e247cce777ca82c966612', slot: "tooltip-trigger", type: "secondaryText", "data-name": "column-manager-trigger", "aria-label": this.translations.ATUI.TABLE.MANAGE_COLUMNS }, index.h("at-icon", { key: '4bf74744d0f7c87cc3b332d66a71ba1e96a6c487', slot: "icon", name: "column" })), index.h("span", { key: 'c8593283e454638111103013db5ee3d0cbea54e1' }, this.translations.ATUI.TABLE.MANAGE_COLUMNS))), index.h("at-checkbox-group", { key: '427b2450c15cf16a9bc82017c54e3a3824487e13', class: "w-fit", options: this.col_defs
                ? this.col_defs
                    .filter((colDef) => colDef.headerName &&
                    colDef.headerName.trim() !== '')
                    .map((colDef) => {
                    return {
                        value: agGridColumnId.agGridColumnId(colDef),
                        label: colDef.headerName,
                    };
                })
                : [], value: this.checkedColumns, onAtuiChange: (event) => this.changeHandler(event) })));
    }
    static get watchers() { return {
        "col_defs": [{
                "colDefsChanged": 0
            }]
    }; }
};

/**
 * Do not edit directly
 * Generated on Wed, 15 Apr 2026 22:14:58 GMT
 */

const TOKEN_STATE_ACTIVE_BASE = "#7EB5EA";
const TOKEN_FONT_SIZE_BASE = "1rem";
const TOKEN_FONT_FAMILY_BASE = "'Inter Variable', 'Helvetica Neue', Helvetica, Arial, sans-serif";

class AtTableComponentsConfigs {
    static defaultPageSize = 10;
    static cellComponentsLoaded = false;
    /**
     * Ensures all table cell components are registered as custom elements.
     * This is crucial for production builds where tree-shaking might remove
     * seemingly unused components.
     */
    static ensureCellComponentsLoaded() {
        if (this.cellComponentsLoaded)
            return;
        try {
            // Prevent tree-shaking by referencing all components
            const cellComponents = [
                atCheckboxCell_entry.at_checkbox_cell,
                atRadioCell_entry.at_radio_cell,
                atHealthDotCell_entry.at_health_dot_cell,
                atRelativeDatetimeCell_entry.at_relative_datetime_cell,
                atTextCell_entry.at_text_cell,
                atTextStatusCell_entry.at_text_status_cell,
                atTextBadgeCell_entry.at_text_badge_cell,
                atTextIconCell_entry.at_text_icon_cell,
                atTitleSubtitleCell_entry.at_title_subtitle_cell,
                atTitleSubtitleDateCell_entry.at_title_subtitle_date_cell,
                atEditTextCell_entry.at_edit_text_cell,
                atChipListCell_entry.at_chip_list_cell,
                atToggleCell_entry.at_toggle_cell,
                atMultiBtnCell_entry.at_multi_btn_cell,
                atColorStatusCell_entry.at_color_status_cell,
                atTextImageCell_entry.at_text_image_cell,
                atMenuCell_entry.at_menu_cell,
                atProgressBarCell_entry.at_progress_bar_cell,
                atBadgeCountCell_entry.at_badge_count_cell,
                atSignalStrengthCell_entry.at_signal_strength_cell,
                atCheckboxHeader_entry.at_checkbox_header,
            ];
            // Force reference to prevent tree-shaking
            cellComponents.forEach((component) => {
                if (typeof component !== 'function') {
                    throw new Error(`Invalid component: ${component}`);
                }
            });
            this.cellComponentsLoaded = true;
        }
        catch (error) {
            console.error('Error preserving table cell components:', error);
        }
    }
    /**
     * Returns the framework components for AG Grid.
     * Automatically ensures all cell components are loaded before returning.
     */
    static getFrameworkComponents() {
        this.ensureCellComponentsLoaded();
        return {
            [index$1.AvailableCells.TEXT_CELL]: atTextCell_entry.at_text_cell,
            [index$1.AvailableCells.TEXT_STATUS_CELL]: atTextStatusCell_entry.at_text_status_cell,
            [index$1.AvailableCells.HEALTH_DOT_CELL]: atHealthDotCell_entry.at_health_dot_cell,
            [index$1.AvailableCells.RELATIVE_DATETIME_CELL]: atRelativeDatetimeCell_entry.at_relative_datetime_cell,
            [index$1.AvailableCells.TEXT_WITH_BADGE_CELL]: atTextBadgeCell_entry.at_text_badge_cell,
            [index$1.AvailableCells.TEXT_WITH_ICON_CELL]: atTextIconCell_entry.at_text_icon_cell,
            [index$1.AvailableCells.TITLE_SUBTITLE_CELL]: atTitleSubtitleCell_entry.at_title_subtitle_cell,
            [index$1.AvailableCells.TITLE_SUBTITLE_DATE_CELL]: atTitleSubtitleDateCell_entry.at_title_subtitle_date_cell,
            [index$1.AvailableCells.EDIT_TEXT_CELL]: atEditTextCell_entry.at_edit_text_cell,
            [index$1.AvailableCells.CHIP_LIST_CELL]: atChipListCell_entry.at_chip_list_cell,
            [index$1.AvailableCells.CHECKBOX_CELL]: atCheckboxCell_entry.at_checkbox_cell,
            [index$1.AvailableCells.RADIO_CELL]: atRadioCell_entry.at_radio_cell,
            [index$1.AvailableHeaders.CHECKBOX_HEADER]: atCheckboxHeader_entry.at_checkbox_header,
            [index$1.AvailableCells.TOGGLE_CELL]: atToggleCell_entry.at_toggle_cell,
            [index$1.AvailableCells.MULTI_BTN_CELL]: atMultiBtnCell_entry.at_multi_btn_cell,
            [index$1.AvailableCells.COLOR_STATUS_CELL]: atColorStatusCell_entry.at_color_status_cell,
            [index$1.AvailableCells.TEXT_WITH_IMAGE_CELL]: atTextImageCell_entry.at_text_image_cell,
            [index$1.AvailableCells.MENU_CELL]: atMenuCell_entry.at_menu_cell,
            [index$1.AvailableCells.PROGRESS_BAR_CELL]: atProgressBarCell_entry.at_progress_bar_cell,
            [index$1.AvailableCells.BADGE_COUNT_CELL]: atBadgeCountCell_entry.at_badge_count_cell,
            [index$1.AvailableCells.SIGNAL_STRENGTH_CELL]: atSignalStrengthCell_entry.at_signal_strength_cell,
        };
    }
    /**
     * Force reset the loading state (useful for testing)
     */
    static reset() {
        this.cellComponentsLoaded = false;
    }
}

class AtTableEmptyStateOverlay {
    el;
    placeholder;
    actionButton;
    onAction;
    resizeObserver;
    onAttachedChange;
    init(params) {
        this.el = document.createElement('div');
        this.el.className = 'pointer-events-auto w-full';
        this.el.setAttribute('data-name', 'no-data-overlay');
        this.applyEmptyState(params);
        this.resizeObserver = new ResizeObserver(() => {
            const height = this.el.offsetHeight;
            if (height > 0) {
                params.onHeightChange(height);
            }
        });
        this.resizeObserver.observe(this.el);
        this.onAttachedChange = params.onAttachedChange;
        this.onAttachedChange(true);
    }
    getGui() {
        return this.el;
    }
    refresh(params) {
        this.applyEmptyState(params);
    }
    destroy() {
        this.resizeObserver.disconnect();
        this.onAttachedChange(false);
    }
    applyEmptyState(emptyState) {
        if (!this.placeholder || !!emptyState.action !== !!this.actionButton) {
            this.replacePlaceholder(!!emptyState.action);
        }
        this.placeholder.type = emptyState.type;
        this.placeholder.placeholder_title = emptyState.title;
        this.placeholder.content = emptyState.content;
        if (this.actionButton) {
            this.actionButton.label = emptyState.action.label;
        }
        this.onAction = emptyState.action?.onClick;
    }
    /**
     * at-placeholder renders without shadow DOM, so a child appended after it
     * upgrades never reaches its `actions` slot. The button goes in before the
     * placeholder is attached, and a change in whether there is an action
     * swaps in a new placeholder.
     */
    replacePlaceholder(hasAction) {
        const placeholder = document.createElement('at-placeholder');
        placeholder.size = 'md';
        this.actionButton = undefined;
        if (hasAction) {
            const button = document.createElement('at-button');
            button.slot = 'actions';
            button.type = 'secondaryOutline';
            button.setAttribute('data-name', 'no-data-overlay-action');
            button.addEventListener('atuiClick', () => this.onAction?.());
            placeholder.appendChild(button);
            this.actionButton = button;
        }
        if (this.placeholder) {
            this.placeholder.replaceWith(placeholder);
        }
        else {
            this.el.appendChild(placeholder);
        }
        this.placeholder = placeholder;
    }
}

function readRowTops(api) {
    const rowTops = new Map();
    api.forEachNode((node) => {
        if (node.id != null) {
            rowTops.set(node.id, node.rowTop);
        }
    });
    return rowTops;
}
function closeOpenMenusInRow(tableEl, rowId) {
    tableEl
        .querySelectorAll(`.ag-row[row-id="${CSS.escape(rowId)}"]`)
        .forEach((rowEl) => {
        rowEl.querySelectorAll(':popover-open').forEach((panel) => {
            const menu = panel.parentElement?.closest('at-menu');
            void menu?.closeMenu();
        });
    });
}
function closeMenusInMovedRows(tableEl, previousTops, currentTops) {
    currentTops.forEach((top, rowId) => {
        if (previousTops.has(rowId) && previousTops.get(rowId) !== top) {
            closeOpenMenusInRow(tableEl, rowId);
        }
    });
}

const atTableCss = () => `.ag-header-cell{height:48px}.ag-cell,.ag-header-cell{padding-left:13px !important;padding-right:13px !important}.ag-cell-wrapper,.ag-cell-value{min-width:0}.ag-cell:has(at-checkbox-cell),.ag-cell:has([data-name=selection-cell]),.ag-cell:has([data-name=selection-radio-cell]),.ag-header-cell:has(at-checkbox-header),.ag-header-cell:has([data-name=selection-header]){padding-left:6px !important;padding-right:6px !important}.ag-cell:has(at-checkbox-cell) at-checkbox,.ag-cell:has([data-name=selection-cell]) at-checkbox,.ag-header-cell:has(at-checkbox-header) at-checkbox,.ag-header-cell:has([data-name=selection-header]) at-checkbox{width:auto}.ag-cell-wrapper:has(at-checkbox-cell),.ag-cell-value:has(at-checkbox-cell),.ag-cell-wrapper:has([data-name=selection-cell]),.ag-cell-value:has([data-name=selection-cell]),.ag-cell-wrapper:has([data-name=selection-radio-cell]),.ag-cell-value:has([data-name=selection-radio-cell]){width:100%;min-width:0;overflow:visible}.ag-cell:has(at-checkbox-cell) at-checkbox-cell{justify-content:center}.ag-header-cell:has(at-checkbox-header) .ag-header-cell-comp-wrapper,.ag-header-cell:has(at-checkbox-header) .ag-header-cell-label{width:100%;justify-content:center}.ag-cell:has(at-chip-list-cell){height:100% !important;align-items:center !important}.ag-header-cell atui-checkbox[aria-checked],.ag-cell atui-checkbox[aria-checked],atui-menu atui-checkbox[aria-checked]{background-color:transparent}.ag-header-cell-text{font-size:var(--token-font-size-xs);font-weight:var(--token-font-weight-med)}.ag-header-cell.at-header-text-hidden .ag-header-cell-text{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0}.ag-header-cell[col-id=colorStatusCell],.ag-cell[col-id=colorStatusCell]{padding-left:0 !important;padding-right:0 !important;width:var(--colorStatusColWidth) !important;border:none !important}.ag-theme-atui--has-rows .ag-layout-auto-height .ag-grid-scrolling-rows{min-height:unset !important}.ag-theme-atui:not(.ag-theme-atui--has-rows) .ag-layout-auto-height .ag-grid-scrolling-rows{min-height:var(--at-table-empty-state-height, 150px)}.ag-theme-atui [data-name=no-data-overlay]{clip-path:inset(1px 0 0)}.ag-row.atui-row-selected,.ag-row.atui-row-selected .ag-cell{background-color:var(--token-table-row-selected-background)}`;

const loadAgGrid = () => Promise.resolve().then(function () { return require('./ag-grid-runtime-DwHAJqEk.js'); });
const CHEVRON_DOWN_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
const PAGINATION_PAGE_SIZE_SELECTOR = [5, 10, 20, 50, 100];
function paginationLocaleText(labels) {
    const pageSizeWithoutColon = labels.PAGE_SIZE.replace(/[:：]\s*$/, '');
    return {
        pageSizeSelectorLabel: labels.PAGE_SIZE,
        ariaPageSizeSelectorLabel: pageSizeWithoutColon,
        page: labels.PAGE,
        of: labels.OF,
        to: labels.TO,
        firstPage: labels.FIRST_PAGE,
        previousPage: labels.PREVIOUS_PAGE,
        nextPage: labels.NEXT_PAGE,
        lastPage: labels.LAST_PAGE,
    };
}
/** The menu cell's icon button plus the cell's padding. */
const MENU_COLUMN_WIDTH = 56;
const HIDDEN_HEADER_TEXT_CLASS = 'at-header-text-hidden';
const AtTableComponent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atSortChange = index.createEvent(this, "atSortChange", 7);
        this.atColumnVisibilityChange = index.createEvent(this, "atColumnVisibilityChange", 7);
        this.atGridReady = index.createEvent(this, "atGridReady", 7);
    }
    /**
     * Data provided to the table
     */
    table_data;
    /**
     * Column definitions for the table
     */
    col_defs;
    /**
     * Default page size of the table if pagination is activated
     */
    page_size = 10;
    /**
     * Disables the default sorting provided by agGrid.
     */
    use_custom_sorting = false;
    /**
     * Disables the default pagination provided by agGrid.
     * When using custom pagination, the default sorting
     * provided by ag grid will not work correctly.
     */
    use_custom_pagination = false;
    /**
     * Initialises the grid automatically. On by default; turn it off when the
     * table is controlled by a parent component, which must then call
     * createGrid() itself.
     */
    can_auto_init = true;
    /**
     * If true, scales the columns to fill the table's width, keeping their relative widths
     * and never shrinking a column below its configured width. Skipped while any shown,
     * unpinned column has `flex`, because flex already fills the table, and once the user
     * resizes a column. Set `suppressSizeToFit` on a column to keep its width.
     */
    auto_size_columns = true;
    /**
     * Field on each row whose value uniquely identifies it. Supplying it lets AG Grid
     * match incoming rows to the ones it already has, so a `table_data` swap updates
     * rows in place instead of rebuilding every node.
     */
    row_id_field;
    /**
     * Empty state drawn in the grid body, under the column headers, whenever no rows are
     * displayed - including when a filter or search hides every row. Shows an
     * `at-placeholder` of the given `type` and `title`, with `content` as a body line and
     * `action` as a button under it. Read when the grid is created; later changes update
     * the placeholder in place. Leave unset to keep AG Grid's own no-rows message.
     */
    empty_state;
    /**
     * The AG Grid API
     */
    ag_grid;
    get el() { return index.getElement(this); }
    hasUserResizedColumn = false;
    resizeObserver;
    rowTops = new Map();
    /**
     * Emits an event when a column's sorting state changes.
     * Used to perform sorting outside of agGrid, when use_custom_sorting is set.
     * Data in the table should be updated using the agGrid api:
     * ```agGrid.setGridOption("rowData", yourNewData)```
     */
    atSortChange;
    /**
     * Emits the fields of every column AG Grid currently has hidden, whenever that set
     * changes - including when a column is dragged off the grid, which no host control
     * goes through.
     */
    atColumnVisibilityChange;
    /**
     * Emits the live AG Grid API whenever a grid is built. `createGrid()` destroys any
     * previous grid, so a host that cached an earlier one is holding a destroyed
     * instance until this re-publishes.
     */
    atGridReady;
    activeFilters = {};
    agGrid;
    pendingGrid;
    tableCreated = false;
    hasDisplayedRows = false;
    emptyStateHeight;
    attachedEmptyStateOverlays = 0;
    handleEmptyStateChange(newEmptyState, oldEmptyState) {
        const isUnchanged = newEmptyState?.type === oldEmptyState?.type &&
            newEmptyState?.title === oldEmptyState?.title &&
            newEmptyState?.content === oldEmptyState?.content &&
            newEmptyState?.action?.label === oldEmptyState?.action?.label &&
            newEmptyState?.action?.onClick === oldEmptyState?.action?.onClick;
        if (this.agGrid && this.tableCreated && !isUnchanged) {
            this.agGrid.setGridOption('noRowsOverlayComponentParams', this.emptyStateOverlayParams());
        }
    }
    async handleTableDataChange(newData) {
        if (this.agGrid && this.tableCreated) {
            this.agGrid.setGridOption('rowData', newData?.items || []);
            this.updateDisplayedRowsState(this.agGrid);
            setTimeout(() => this.fitColumnsToGrid(this.agGrid), 0);
        }
    }
    /**
     * `paginationPageSize` is only read when the grid is constructed, so without
     * this a `page_size` change after creation was silently ignored — the grid
     * kept whatever value was current at construction time.
     */
    handlePageSizeChange(newPageSize) {
        if (this.agGrid && this.tableCreated && newPageSize > 0) {
            this.agGrid.setGridOption('paginationPageSize', newPageSize);
        }
    }
    /**
     * Makes each column searchable by the text its cell renderer displays rather than by the
     * raw field value. A consumer-supplied getQuickFilterText always takes precedence,
     * except on a column flagged `excludeFromGlobalSearch`, which contributes nothing -
     * the same precedence `at-search-table`'s own matcher applies.
     */
    withSearchText(colDefs) {
        return (colDefs ?? []).map((colDef) => {
            if (colDef.excludeFromGlobalSearch === true) {
                return { ...colDef, getQuickFilterText: () => '' };
            }
            if (colDef.getQuickFilterText) {
                return colDef;
            }
            return {
                ...colDef,
                getQuickFilterText: (params) => agGridColumnId.resolveCellSearchText(colDef, params.value, params.data),
            };
        });
    }
    handleColDefsChange(newColDefs) {
        if (this.agGrid && this.tableCreated) {
            this.agGrid.setGridOption('columnDefs', this.withSearchText(this.withColumnDefaults(newColDefs)));
            setTimeout(() => this.fitColumnsToGrid(this.agGrid), 0);
        }
    }
    /**
     * ag-grid clears a column's `flex` once anything sets its width, so fitting a grid
     * with a flex column would stop that column filling the table.
     */
    fitColumnsToGrid(api) {
        if (!this.auto_size_columns || this.hasUserResizedColumn) {
            return;
        }
        const configuredWidths = api
            .getAllDisplayedColumns()
            .flatMap((column) => {
            const { width, initialWidth } = column.getColDef();
            const configured = width ?? initialWidth;
            return configured === undefined || column.getFlex() > 0
                ? []
                : [{ key: column, width: configured }];
        });
        // ag-grid only flexes unpinned columns.
        const hasFlexColumn = api
            .getDisplayedCenterColumns()
            .some((column) => column.getFlex() > 0);
        if (hasFlexColumn) {
            // Undoes a fit made while the flex column was hidden.
            api.applyColumnState({
                state: configuredWidths.map(({ key, width }) => ({
                    colId: key.getColId(),
                    width,
                })),
            });
            return;
        }
        // A configured width is a floor, so a narrow table scrolls rather than cutting text off.
        api.sizeColumnsToFit({
            columnLimits: configuredWidths.map(({ key, width }) => ({
                key,
                minWidth: width,
            })),
        });
    }
    withHiddenHeaderText(headerClass) {
        if (typeof headerClass === 'function') {
            return (params) => [headerClass(params), HIDDEN_HEADER_TEXT_CLASS].flat();
        }
        return [headerClass ?? [], HIDDEN_HEADER_TEXT_CLASS].flat();
    }
    /**
     * Gives every named column its name as a header tooltip, so a header cut off by a
     * narrow column can still be read. Hides the title of a column that sets
     * `hideHeaderText`. Also sizes a menu column to its button when the
     * column defs leave it unsized, since otherwise it is ag-grid's default 200px once a
     * flex column stops the fit.
     */
    withColumnDefaults(colDefs) {
        return (colDefs ?? []).map((colDef) => {
            const named = colDef.headerName
                ? {
                    ...colDef,
                    headerTooltip: colDef.headerTooltip ?? colDef.headerName,
                }
                : colDef;
            const withTooltip = colDef.hideHeaderText
                ? {
                    ...named,
                    headerClass: this.withHiddenHeaderText(colDef.headerClass),
                }
                : named;
            const isSized = [
                colDef.width,
                colDef.initialWidth,
                colDef.minWidth,
                colDef.maxWidth,
                colDef.flex,
            ].some((value) => value !== undefined);
            if (colDef.cellRenderer !== index$1.AvailableCells.MENU_CELL || isSized) {
                return withTooltip;
            }
            return {
                ...withTooltip,
                minWidth: MENU_COLUMN_WIDTH,
                maxWidth: MENU_COLUMN_WIDTH,
                suppressSizeToFit: true,
            };
        });
    }
    /**
     * Re-applies the column defs so ag-grid's own sorting is neutralised, or
     * restored, when the prop arrives after the grid has been created - the
     * same late-binding case as `use_custom_pagination`. Without this a
     * server-driven table sorts its current page client-side while the
     * consumer also re-sorts server-side.
     */
    handleUseCustomSortingChange() {
        if (this.agGrid && this.tableCreated) {
            this.agGrid.setGridOption('columnDefs', this.resolveColumnDefs(this.withColumnDefaults(this.col_defs)));
        }
    }
    /**
     * Stubs out each column's comparator when the consumer sorts externally,
     * leaving the defs untouched otherwise.
     */
    resolveColumnDefs(colDefs) {
        if (!this.use_custom_sorting) {
            return colDefs;
        }
        return (colDefs ?? []).map((colDef) => ({
            ...colDef,
            comparator: () => 0,
        }));
    }
    /**
     * Keeps ag-grid's built-in paging panel in sync with the prop.
     *
     * The prop can arrive after the grid has already been created - e.g. a
     * consumer binding it a tick late, or `at-search-table` forwarding
     * `server_side_mode` that Angular applies after the element's first render.
     * `createGrid` reads the prop once, so without this the grid keeps the
     * paging panel it was built with and the consumer's own pagination footer
     * renders alongside it, giving two footers.
     */
    handleUseCustomPaginationChange() {
        if (this.agGrid && this.tableCreated) {
            this.applyPaginationOptions(this.agGrid);
        }
    }
    /**
     * `paginationPageSizeSelector` is an initial-only ag-grid option, so it is
     * set once in `createGrid` rather than here.
     */
    applyPaginationOptions(api) {
        if (this.use_custom_pagination) {
            api.setGridOption('pagination', false);
            return;
        }
        api.setGridOption('pagination', true);
        api.setGridOption('paginationPageSize', this.page_size);
    }
    /** Re-attaches on reconnect, as disconnecting tears the observer down. */
    connectedCallback() {
        this.observeGridResize();
    }
    /**
     * ag-grid's gridSizeChanged doesn't fire when an autoHeight grid narrows. The grid's
     * root is observed rather than the host, which is inline and so never reports a size.
     */
    observeGridResize() {
        this.resizeObserver?.disconnect();
        const gridRoot = this.el.querySelector('.ag-root-wrapper');
        if (!gridRoot || typeof ResizeObserver === 'undefined') {
            return;
        }
        this.resizeObserver = new ResizeObserver(() => this.fitColumnsToGrid(this.agGrid));
        this.resizeObserver.observe(gridRoot);
    }
    disconnectedCallback() {
        this.resizeObserver?.disconnect();
        this.resizeObserver = undefined;
    }
    async componentDidLoad() {
        if (!this.can_auto_init) {
            this.tableCreated = true;
        }
        await this.initGrid();
    }
    async componentDidUpdate() {
        await this.initGrid();
    }
    async initGrid() {
        const gridInitializedByHost = this.ag_grid && !this.agGrid;
        const gridReadyForCreation = this.col_defs && !this.tableCreated;
        if (gridInitializedByHost) {
            this.agGrid = this.ag_grid;
            this.tableCreated = true;
            this.updateDisplayedRowsState(this.agGrid);
            return;
        }
        if (gridReadyForCreation) {
            try {
                this.agGrid = await this.createGrid();
                this.tableCreated = true;
            }
            catch (error) {
                // The next update tries again, as createGrid() keeps no failed build.
                this.reportGridBuildFailure(error);
            }
        }
    }
    /** A table removed while its grid loaded has nothing to report. */
    reportGridBuildFailure(error) {
        if (this.el.isConnected) {
            console.error('at-table could not build its grid', error);
        }
    }
    updateDisplayedRowsState(api) {
        this.hasDisplayedRows = api.getDisplayedRowCount() > 0;
    }
    emptyStateOverlayParams() {
        return {
            ...this.empty_state,
            onHeightChange: (height) => {
                this.emptyStateHeight = height;
            },
            onAttachedChange: (isAttached) => {
                this.attachedEmptyStateOverlays += isAttached ? 1 : -1;
            },
        };
    }
    /**
     * AG Grid only shows its no-rows overlay when the row data itself is empty, so a
     * filter or search that hides every row would otherwise leave a blank body.
     */
    syncEmptyStateOverlay(api) {
        if (!this.empty_state) {
            return;
        }
        const isEmpty = api.getDisplayedRowCount() === 0;
        const isShown = this.attachedEmptyStateOverlays > 0;
        if (isEmpty && !isShown) {
            api.showNoRowsOverlay();
        }
        else if (!isEmpty && isShown) {
            api.hideOverlay();
        }
    }
    /**
     * Method used to initialize the table.
     *
     * ag-grid loads the first time a table builds its grid. The returned promise rejects
     * if that load fails or the table leaves the DOM before it finishes; a later call
     * tries again.
     *
     * @returns The [AG Grid API](https://www.ag-grid.com/javascript-data-grid/grid-api/)
     */
    async createGrid() {
        this.pendingGrid ??= this.buildGrid();
        return this.pendingGrid;
    }
    async buildGrid() {
        let translations;
        let agGridRuntime;
        try {
            [translations, agGridRuntime] = await Promise.all([
                translation.fetchTranslations(this.el),
                loadAgGrid(),
            ]);
        }
        finally {
            // Calls that arrive during the load share this build. Once the load settles a
            // later call starts afresh: past this point the build is synchronous, so it reads
            // the latest props, and a load that failed is tried again rather than kept.
            this.pendingGrid = undefined;
        }
        if (!this.el.isConnected) {
            throw new Error('at-table was removed from the DOM before its grid was built');
        }
        const { createGrid, iconOverrides, themeQuartz } = agGridRuntime;
        if (this.agGrid) {
            this.agGrid.destroy();
        }
        this.hasUserResizedColumn = false;
        this.rowTops = new Map();
        const agAtuiTheme = themeQuartz
            .withPart(iconOverrides({
            type: 'image',
            mask: true,
            icons: { 'small-down': { svg: CHEVRON_DOWN_ICON } },
        }))
            .withParams({
            browserColorScheme: 'inherit',
            fontFamily: TOKEN_FONT_FAMILY_BASE,
            fontSize: TOKEN_FONT_SIZE_BASE,
            accentColor: TOKEN_STATE_ACTIVE_BASE,
            paginationPanelHeight: { ref: 'rowHeight' },
        });
        const gridOptions = {
            theme: agAtuiTheme,
            domLayout: 'autoHeight',
            rowData: this.table_data ? this.table_data.items : [],
            columnDefs: this.resolveColumnDefs(this.withSearchText(this.withColumnDefaults(this.col_defs))),
            enableBrowserTooltips: true,
            enableCellTextSelection: true,
            ...(this.row_id_field && {
                getRowId: (params) => String(params.data?.[this.row_id_field]),
            }),
            animateRows: true,
            components: AtTableComponentsConfigs.getFrameworkComponents(),
            ...(this.empty_state && {
                noRowsOverlayComponent: AtTableEmptyStateOverlay,
                noRowsOverlayComponentParams: this.emptyStateOverlayParams(),
            }),
            onModelUpdated: (event) => {
                const currentTops = readRowTops(event.api);
                closeMenusInMovedRows(this.el, this.rowTops, currentTops);
                this.rowTops = currentTops;
                this.updateDisplayedRowsState(event.api);
                this.syncEmptyStateOverlay(event.api);
            },
            onColumnResized: (event) => {
                if (event.source === 'uiColumnResized') {
                    this.hasUserResizedColumn = true;
                }
            },
            onColumnVisible: (event) => {
                this.atColumnVisibilityChange.emit(event.api
                    .getColumnState()
                    .filter((state) => state.hide)
                    .map((state) => state.colId));
                this.fitColumnsToGrid(event.api);
            },
            onSortChanged: (event) => {
                const sortColumns = event.api
                    .getColumnState()
                    .filter((s) => s.sort != null);
                if (sortColumns.length > 0) {
                    this.atSortChange.emit({
                        colId: sortColumns[0].colId,
                        sortDirection: sortColumns[0].sort,
                    });
                }
                else {
                    this.atSortChange.emit({
                        colId: null,
                        sortDirection: null,
                    });
                }
            },
        };
        if (!this.use_custom_pagination) {
            gridOptions.pagination = true;
            gridOptions.paginationPageSize = this.page_size;
            gridOptions.paginationPageSizeSelector =
                PAGINATION_PAGE_SIZE_SELECTOR;
            gridOptions.paginationPanels = [
                'pageSize',
                'rowSummary',
                { type: 'pageSummary', suppressPageInput: true },
            ];
        }
        else {
            gridOptions.pagination = false;
        }
        gridOptions.localeText = paginationLocaleText(translations.ATUI.TABLE.PAGINATION);
        const gridApi = createGrid(this.el, gridOptions);
        this.agGrid = gridApi;
        this.tableCreated = true;
        this.updateDisplayedRowsState(gridApi);
        this.observeGridResize();
        this.atGridReady.emit(gridApi);
        return gridApi;
    }
    /**
     * Gets the AG Grid API instance
     *
     * @returns The AG Grid API
     */
    async getGridApi() {
        return this.agGrid;
    }
    render() {
        return (index.h(index.Host, { key: 'becaf47fbd8664e89b4117ea33f5b0496c276444', class: {
                'ag-theme-atui': true,
                'ag-theme-atui--has-rows': this.hasDisplayedRows,
            }, style: this.emptyStateHeight
                ? {
                    '--at-table-empty-state-height': `${this.emptyStateHeight}px`,
                }
                : undefined }));
    }
    static get watchers() { return {
        "empty_state": [{
                "handleEmptyStateChange": 0
            }],
        "table_data": [{
                "handleTableDataChange": 0
            }],
        "page_size": [{
                "handlePageSizeChange": 0
            }],
        "col_defs": [{
                "handleColDefsChange": 0
            }],
        "use_custom_sorting": [{
                "handleUseCustomSortingChange": 0
            }],
        "use_custom_pagination": [{
                "handleUseCustomPaginationChange": 0
            }]
    }; }
};
AtTableComponent.style = atTableCss();

const AtTableActionsComponent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atExportCsv = index.createEvent(this, "atExportCsv", 7);
        this.atExportPdf = index.createEvent(this, "atExportPdf", 7);
        this.atChange = index.createEvent(this, "atChange", 7);
    }
    /**
     * AG Grid Api (provided by at-table createGrid method)
     */
    ag_grid;
    /**
     * Emits an event when 'Export CSV' is pressed on provided at-table-export-menu
     */
    atExportCsv;
    /**
     * Emits an event when 'Export PDF' is pressed on provided at-table-export-menu
     */
    atExportPdf;
    /**
     * Emits an event when filters change
     */
    atChange;
    /**
     * Every component slotted into this toolbar emits `atChange`, not
     * `atuiChange`:
     *
     * - `at-table-filters`     — `@Event() atChange`
     * - `at-table-export-menu` — `@Event() atChange`
     * - `at-column-manager`    — `@Event({ eventName: 'atChange' })`
     * - `at-search`            — `@Event({ eventName: 'atChange' })`; the class
     *   property is named `atuiChange`, but the event emitted is `atChange`
     *
     * Listening for `atuiChange` meant this switch never ran, so a toolbar
     * composed directly from these parts had inert search, filters and export.
     * The only `atuiChange` that reaches here bubbles out of
     * `at-column-manager`'s inner `at-checkbox-group`, whose `string[]` payload
     * does not match what the `column-manager` branch reads.
     *
     * These event names break the repo's `atui*` convention, which is what made
     * the mismatch easy to miss. Renaming them is a breaking public API change,
     * so this aligns the listener with what is emitted today.
     *
     * The host re-emits `atChange` for the `filters` case. That re-enters this
     * handler with `event.target` as the host, whose `slot` is empty, so no case
     * matches and it terminates.
     *
     * `ag_grid` is optional-chained because the toolbar can be interacted with
     * before a host has handed it a grid.
     */
    changeHandler(event) {
        const target = event.target;
        // at-search-table nests an at-table-actions purely for layout and wires its own
        // handler to every child, so without this each child's atChange is handled twice:
        // its export menu emits atExportCsv/atExportPdf from both components.
        //
        // Its search box is not double-handled, but only because at-search-table wraps it
        // in an at-control-group that carries slot="search" while the event's target is
        // the at-search itself, whose slot is empty.
        if (target.closest('at-search-table')) {
            return;
        }
        switch (target.slot) {
            case 'column-manager':
                this.ag_grid?.setColumnsVisible([event.detail.id], event.detail.checked);
                break;
            case 'search':
                this.ag_grid?.setGridOption('quickFilterText', event.detail);
                break;
            case 'export-menu':
                if (event.detail === 'CSV')
                    this.atExportCsv.emit();
                if (event.detail === 'PDF')
                    this.atExportPdf.emit(this.getVisibleColumns());
                break;
            // The rendered slot is `filters`, which is the name `at-search-table`
            // uses. This case said `dropdown-filters` — a name only the stories
            // and the e2e fixture ever used — so it never matched either.
            case 'filters':
                this.atChange.emit(event.detail);
                break;
        }
    }
    getVisibleColumns() {
        if (!this.ag_grid) {
            return [];
        }
        return this.ag_grid.getAllDisplayedColumns().map((column) => {
            const userProvidedColDef = column.getUserProvidedColDef();
            return {
                actualWidth: column.getActualWidth(),
                field: userProvidedColDef?.field || '',
                displayName: this.ag_grid.getDisplayNameForColumn(column, 'header'),
            };
        });
    }
    render() {
        return (index.h(index.Host, { key: '18c001d9b36e925f3d07a7e8255f3fd819a43d0c', class: "relative flex flex-col gap-8 pt-8 pb-8" }, index.h("div", { key: '9519f0e11a7b707835eba0dca76198dc6baecff8', class: "flex justify-between" }, index.h("div", { key: 'bb7788ff6b5c9d8a147a44a30ad39fd119abac11', class: "flex flex-wrap items-end gap-8" }, index.h("slot", { key: '1c96a9cdc408fafbb6a38bf4936b0a2085480027', name: "search" }), index.h("slot", { key: 'eb752a9e9d9e8053de43a85134e60faf8549c026', name: "filter-bar" })), index.h("div", { key: '36d323782778afb6c86ba27e30c25e6ef426b32c', class: "flex items-center gap-4" }, index.h("slot", { key: '2972029b118921c5e5c2312187c1004040aa95a0', name: "reload-button" }), index.h("slot", { key: '22eadccf3532024f505301ba407814f3e6192a71', name: "export-menu" }), index.h("slot", { key: '58aee04b1c1922ebb1208cf946895e3daed0a475', name: "column-manager" }), index.h("slot", { key: 'ecabd5c409c534ce85fce7a2f84bb836276f6c51', name: "leading-actions" }), index.h("slot", { key: '43379410891d0a6c88f48ef14d7c1d875c6e30bf', name: "actions" }))), index.h("slot", { key: '705f8bcaed2f0d373b6bb07421044bb60601d209', name: "filters" })));
    }
};

exports.at_checkbox_group = AtCheckboxGroup;
exports.at_column_manager = AtColumnManagerComponent;
exports.at_table = AtTableComponent;
exports.at_table_actions = AtTableActionsComponent;
