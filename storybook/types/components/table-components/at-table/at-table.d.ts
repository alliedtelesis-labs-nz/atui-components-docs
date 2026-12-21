import { EventEmitter } from '../../../stencil-public-runtime';
import type { ColDef, GridApi } from 'ag-grid-community';
import { AtITableEmptyState } from '../../../models/searchTableModel';
/**
 * @category Data Tables
 * @description A comprehensive data table component with sorting, filtering, pagination, and selection capabilities. Features responsive design, customizable columns, and accessibility support.
 *
 * When an update moves a row (an insert above it, a sort, a filter), the table closes any at-menu open in that row.
 */
export declare class AtTableComponent {
    /**
     * Data provided to the table
     */
    table_data: {
        items: any[];
        total: number;
    };
    /**
     * Column definitions for the table
     */
    col_defs: ColDef[];
    /**
     * Default page size of the table if pagination is activated
     */
    page_size: number;
    /**
     * Disables the default sorting provided by agGrid.
     */
    use_custom_sorting: boolean;
    /**
     * Disables the default pagination provided by agGrid.
     * When using custom pagination, the default sorting
     * provided by ag grid will not work correctly.
     */
    use_custom_pagination: boolean;
    /**
     * Initialises the grid automatically. On by default; turn it off when the
     * table is controlled by a parent component, which must then call
     * createGrid() itself.
     */
    can_auto_init: boolean;
    /**
     * If true, scales the columns to fill the table's width, keeping their relative widths
     * and never shrinking a column below its configured width. Skipped while any shown,
     * unpinned column has `flex`, because flex already fills the table, and once the user
     * resizes a column. Set `suppressSizeToFit` on a column to keep its width.
     */
    auto_size_columns: boolean;
    /**
     * Field on each row whose value uniquely identifies it. Supplying it lets AG Grid
     * match incoming rows to the ones it already has, so a `table_data` swap updates
     * rows in place instead of rebuilding every node.
     */
    row_id_field: string;
    /**
     * Empty state drawn in the grid body, under the column headers, whenever no rows are
     * displayed - including when a filter or search hides every row. Shows an
     * `at-placeholder` of the given `type` and `title`, with `content` as a body line and
     * `action` as a button under it. Read when the grid is created; later changes update
     * the placeholder in place. Leave unset to keep AG Grid's own no-rows message.
     */
    empty_state?: AtITableEmptyState;
    /**
     * The AG Grid API
     */
    ag_grid: GridApi;
    el: HTMLAtTableElement;
    private hasUserResizedColumn;
    private resizeObserver?;
    private rowTops;
    /**
     * Emits an event when a column's sorting state changes.
     * Used to perform sorting outside of agGrid, when use_custom_sorting is set.
     * Data in the table should be updated using the agGrid api:
     * ```agGrid.setGridOption("rowData", yourNewData)```
     */
    atSortChange: EventEmitter<{
        colId: string;
        sortDirection: 'asc' | 'desc' | null;
    }>;
    /**
     * Emits the fields of every column AG Grid currently has hidden, whenever that set
     * changes - including when a column is dragged off the grid, which no host control
     * goes through.
     */
    atColumnVisibilityChange: EventEmitter<string[]>;
    /**
     * Emits the live AG Grid API whenever a grid is built. `createGrid()` destroys any
     * previous grid, so a host that cached an earlier one is holding a destroyed
     * instance until this re-publishes.
     */
    atGridReady: EventEmitter<GridApi>;
    activeFilters: {
        [key: string]: string;
    };
    private agGrid;
    private pendingGrid?;
    tableCreated: boolean;
    private hasDisplayedRows;
    private emptyStateHeight?;
    private attachedEmptyStateOverlays;
    handleEmptyStateChange(newEmptyState?: AtITableEmptyState, oldEmptyState?: AtITableEmptyState): void;
    handleTableDataChange(newData: {
        items: any[];
        total: number;
    }): Promise<void>;
    /**
     * `paginationPageSize` is only read when the grid is constructed, so without
     * this a `page_size` change after creation was silently ignored — the grid
     * kept whatever value was current at construction time.
     */
    handlePageSizeChange(newPageSize: number): void;
    /**
     * Makes each column searchable by the text its cell renderer displays rather than by the
     * raw field value. A consumer-supplied getQuickFilterText always takes precedence,
     * except on a column flagged `excludeFromGlobalSearch`, which contributes nothing -
     * the same precedence `at-search-table`'s own matcher applies.
     */
    private withSearchText;
    handleColDefsChange(newColDefs: ColDef[]): void;
    /**
     * ag-grid clears a column's `flex` once anything sets its width, so fitting a grid
     * with a flex column would stop that column filling the table.
     */
    private fitColumnsToGrid;
    private withHiddenHeaderText;
    /**
     * Gives every named column its name as a header tooltip, so a header cut off by a
     * narrow column can still be read. Hides the title of a column that sets
     * `hideHeaderText`. Also sizes a menu column to its button when the
     * column defs leave it unsized, since otherwise it is ag-grid's default 200px once a
     * flex column stops the fit.
     */
    private withColumnDefaults;
    /**
     * Re-applies the column defs so ag-grid's own sorting is neutralised, or
     * restored, when the prop arrives after the grid has been created - the
     * same late-binding case as `use_custom_pagination`. Without this a
     * server-driven table sorts its current page client-side while the
     * consumer also re-sorts server-side.
     */
    handleUseCustomSortingChange(): void;
    /**
     * Stubs out each column's comparator when the consumer sorts externally,
     * leaving the defs untouched otherwise.
     */
    private resolveColumnDefs;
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
    handleUseCustomPaginationChange(): void;
    /**
     * `paginationPageSizeSelector` is an initial-only ag-grid option, so it is
     * set once in `createGrid` rather than here.
     */
    private applyPaginationOptions;
    /** Re-attaches on reconnect, as disconnecting tears the observer down. */
    connectedCallback(): void;
    /**
     * ag-grid's gridSizeChanged doesn't fire when an autoHeight grid narrows. The grid's
     * root is observed rather than the host, which is inline and so never reports a size.
     */
    private observeGridResize;
    disconnectedCallback(): void;
    componentDidLoad(): Promise<void>;
    componentDidUpdate(): Promise<void>;
    private initGrid;
    /** A table removed while its grid loaded has nothing to report. */
    private reportGridBuildFailure;
    private updateDisplayedRowsState;
    private emptyStateOverlayParams;
    /**
     * AG Grid only shows its no-rows overlay when the row data itself is empty, so a
     * filter or search that hides every row would otherwise leave a blank body.
     */
    private syncEmptyStateOverlay;
    /**
     * Method used to initialize the table.
     *
     * ag-grid loads the first time a table builds its grid. The returned promise rejects
     * if that load fails or the table leaves the DOM before it finishes; a later call
     * tries again.
     *
     * @returns The [AG Grid API](https://www.ag-grid.com/javascript-data-grid/grid-api/)
     */
    createGrid(): Promise<GridApi>;
    private buildGrid;
    /**
     * Gets the AG Grid API instance
     *
     * @returns The AG Grid API
     */
    getGridApi(): Promise<GridApi>;
    render(): any;
}
