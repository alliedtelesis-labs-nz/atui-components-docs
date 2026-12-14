import { ColDef, GridApi } from 'ag-grid-community';
/**
 * @category Data Tables
 * @description A static data table component for displaying read-only tabular data without interactive features. Ideal for simple data presentation and reports.
 */
export declare class AtStaticTable {
    el: HTMLAtStaticTableElement;
    /**
     * Data to go into the table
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
     * Max number of items per page
     */
    page_size: number;
    /**
     * Adds the column manager. On by default.
     */
    show_column_manager: boolean;
    /**
     * If true, disables pagination on the table and shows all data at once.
     * Useful for server-side pagination where you want to control pagination externally.
     */
    use_custom_pagination?: boolean;
    agGrid: GridApi;
    tableEl: HTMLAtTableElement;
    tableCreated: boolean;
    private hiddenFields;
    resetHiddenFields(): void;
    /**
     * The column manager reads visibility off the col defs it is given, and AG Grid hides
     * a column dragged off the grid without going through it. The grid stays the authority
     * on what is visible; `col_defs` is left as the host wrote it.
     */
    private get managerColDefs();
    componentDidLoad(): Promise<void>;
    componentDidUpdate(): Promise<void>;
    private initGrid;
    render(): any;
}
