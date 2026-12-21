import { h, Host, } from "@stencil/core";
import { resolveCellSearchText } from "../utils/cell-search-text";
import { AvailableCells } from "../../../types/table-cells";
import { TOKEN_FONT_FAMILY_BASE, TOKEN_FONT_SIZE_BASE, TOKEN_STATE_ACTIVE_BASE, } from "@alliedtelesis-labs-nz/atui-design-tokens/build/javascript/vista-manager/_tokens.js";
import { AtTableComponentsConfigs } from "../at-table-components-configs";
import { fetchTranslations } from "../../../utils/translation";
import { AtTableEmptyStateOverlay, } from "./table-empty-state-overlay";
import { closeMenusInMovedRows, readRowTops, } from "./close-menus-in-moved-rows";
const loadAgGrid = () => import('./ag-grid-runtime');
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
/**
 * @category Data Tables
 * @description A comprehensive data table component with sorting, filtering, pagination, and selection capabilities. Features responsive design, customizable columns, and accessibility support.
 *
 * When an update moves a row (an insert above it, a sort, a filter), the table closes any at-menu open in that row.
 */
export class AtTableComponent {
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
    el;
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
                getQuickFilterText: (params) => resolveCellSearchText(colDef, params.value, params.data),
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
            if (colDef.cellRenderer !== AvailableCells.MENU_CELL || isSized) {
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
                fetchTranslations(this.el),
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
        return (h(Host, { key: 'becaf47fbd8664e89b4117ea33f5b0496c276444', class: {
                'ag-theme-atui': true,
                'ag-theme-atui--has-rows': this.hasDisplayedRows,
            }, style: this.emptyStateHeight
                ? {
                    '--at-table-empty-state-height': `${this.emptyStateHeight}px`,
                }
                : undefined }));
    }
    static get is() { return "at-table"; }
    static get originalStyleUrls() {
        return {
            "$": ["./at-table.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["at-table.css"]
        };
    }
    static get properties() {
        return {
            "table_data": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "{\n        items: any[];\n        total: number;\n    }",
                    "resolved": "{ items: any[]; total: number; }",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Data provided to the table"
                },
                "getter": false,
                "setter": false
            },
            "col_defs": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "ColDef[]",
                    "resolved": "ColDef<any, any>[]",
                    "references": {
                        "ColDef": {
                            "location": "import",
                            "path": "ag-grid-community",
                            "id": "../node_modules/ag-grid-community/dist/types/src/main.d.ts::ColDef",
                            "referenceLocation": "ColDef"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Column definitions for the table"
                },
                "getter": false,
                "setter": false
            },
            "page_size": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Default page size of the table if pagination is activated"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "page_size",
                "defaultValue": "10"
            },
            "use_custom_sorting": {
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
                    "text": "Disables the default sorting provided by agGrid."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "use_custom_sorting",
                "defaultValue": "false"
            },
            "use_custom_pagination": {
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
                    "text": "Disables the default pagination provided by agGrid.\nWhen using custom pagination, the default sorting\nprovided by ag grid will not work correctly."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "use_custom_pagination",
                "defaultValue": "false"
            },
            "can_auto_init": {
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
                    "text": "Initialises the grid automatically. On by default; turn it off when the\ntable is controlled by a parent component, which must then call\ncreateGrid() itself."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "can_auto_init",
                "defaultValue": "true"
            },
            "auto_size_columns": {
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
                    "text": "If true, scales the columns to fill the table's width, keeping their relative widths\nand never shrinking a column below its configured width. Skipped while any shown,\nunpinned column has `flex`, because flex already fills the table, and once the user\nresizes a column. Set `suppressSizeToFit` on a column to keep its width."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "auto_size_columns",
                "defaultValue": "true"
            },
            "row_id_field": {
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
                    "text": "Field on each row whose value uniquely identifies it. Supplying it lets AG Grid\nmatch incoming rows to the ones it already has, so a `table_data` swap updates\nrows in place instead of rebuilding every node."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "row_id_field"
            },
            "empty_state": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "AtITableEmptyState",
                    "resolved": "AtITableEmptyState",
                    "references": {
                        "AtITableEmptyState": {
                            "location": "import",
                            "path": "../../../models/searchTableModel",
                            "id": "src/models/searchTableModel.ts::AtITableEmptyState",
                            "referenceLocation": "AtITableEmptyState"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Empty state drawn in the grid body, under the column headers, whenever no rows are\ndisplayed - including when a filter or search hides every row. Shows an\n`at-placeholder` of the given `type` and `title`, with `content` as a body line and\n`action` as a button under it. Read when the grid is created; later changes update\nthe placeholder in place. Leave unset to keep AG Grid's own no-rows message."
                },
                "getter": false,
                "setter": false
            },
            "ag_grid": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "GridApi",
                    "resolved": "GridApi<any>",
                    "references": {
                        "GridApi": {
                            "location": "import",
                            "path": "ag-grid-community",
                            "id": "../node_modules/ag-grid-community/dist/types/src/main.d.ts::GridApi",
                            "referenceLocation": "GridApi"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The AG Grid API"
                },
                "getter": false,
                "setter": false
            }
        };
    }
    static get states() {
        return {
            "activeFilters": {},
            "agGrid": {},
            "tableCreated": {},
            "hasDisplayedRows": {},
            "emptyStateHeight": {}
        };
    }
    static get events() {
        return [{
                "method": "atSortChange",
                "name": "atSortChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emits an event when a column's sorting state changes.\nUsed to perform sorting outside of agGrid, when use_custom_sorting is set.\nData in the table should be updated using the agGrid api:\n```agGrid.setGridOption(\"rowData\", yourNewData)```"
                },
                "complexType": {
                    "original": "{\n        colId: string;\n        sortDirection: 'asc' | 'desc' | null;\n    }",
                    "resolved": "{ colId: string; sortDirection: \"desc\" | \"asc\"; }",
                    "references": {}
                }
            }, {
                "method": "atColumnVisibilityChange",
                "name": "atColumnVisibilityChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emits the fields of every column AG Grid currently has hidden, whenever that set\nchanges - including when a column is dragged off the grid, which no host control\ngoes through."
                },
                "complexType": {
                    "original": "string[]",
                    "resolved": "string[]",
                    "references": {}
                }
            }, {
                "method": "atGridReady",
                "name": "atGridReady",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emits the live AG Grid API whenever a grid is built. `createGrid()` destroys any\nprevious grid, so a host that cached an earlier one is holding a destroyed\ninstance until this re-publishes."
                },
                "complexType": {
                    "original": "GridApi",
                    "resolved": "GridApi<any>",
                    "references": {
                        "GridApi": {
                            "location": "import",
                            "path": "ag-grid-community",
                            "id": "../node_modules/ag-grid-community/dist/types/src/main.d.ts::GridApi",
                            "referenceLocation": "GridApi"
                        }
                    }
                }
            }];
    }
    static get methods() {
        return {
            "createGrid": {
                "complexType": {
                    "signature": "() => Promise<GridApi>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "GridApi": {
                            "location": "import",
                            "path": "ag-grid-community",
                            "id": "../node_modules/ag-grid-community/dist/types/src/main.d.ts::GridApi",
                            "referenceLocation": "GridApi"
                        }
                    },
                    "return": "Promise<GridApi<any>>"
                },
                "docs": {
                    "text": "Method used to initialize the table.\n\nag-grid loads the first time a table builds its grid. The returned promise rejects\nif that load fails or the table leaves the DOM before it finishes; a later call\ntries again.",
                    "tags": [{
                            "name": "returns",
                            "text": "The [AG Grid API](https://www.ag-grid.com/javascript-data-grid/grid-api/)"
                        }]
                }
            },
            "getGridApi": {
                "complexType": {
                    "signature": "() => Promise<GridApi>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "GridApi": {
                            "location": "import",
                            "path": "ag-grid-community",
                            "id": "../node_modules/ag-grid-community/dist/types/src/main.d.ts::GridApi",
                            "referenceLocation": "GridApi"
                        }
                    },
                    "return": "Promise<GridApi<any>>"
                },
                "docs": {
                    "text": "Gets the AG Grid API instance",
                    "tags": [{
                            "name": "returns",
                            "text": "The AG Grid API"
                        }]
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "empty_state",
                "methodName": "handleEmptyStateChange"
            }, {
                "propName": "table_data",
                "methodName": "handleTableDataChange"
            }, {
                "propName": "page_size",
                "methodName": "handlePageSizeChange"
            }, {
                "propName": "col_defs",
                "methodName": "handleColDefsChange"
            }, {
                "propName": "use_custom_sorting",
                "methodName": "handleUseCustomSortingChange"
            }, {
                "propName": "use_custom_pagination",
                "methodName": "handleUseCustomPaginationChange"
            }];
    }
}
