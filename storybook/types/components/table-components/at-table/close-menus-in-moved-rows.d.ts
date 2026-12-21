import type { GridApi } from 'ag-grid-community';
export type RowTops = Map<string, number | null>;
export declare function readRowTops(api: GridApi): RowTops;
export declare function closeMenusInMovedRows(tableEl: HTMLElement, previousTops: RowTops, currentTops: RowTops): void;
