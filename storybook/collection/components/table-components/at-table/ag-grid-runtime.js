import { CellStyleModule, ClientSideRowModelApiModule, ClientSideRowModelModule, ColumnApiModule, ColumnAutoSizeModule, EventApiModule, ExternalFilterModule, HighlightChangesModule, LocaleModule, ModuleRegistry, PaginationModule, QuickFilterModule, RenderApiModule, RowApiModule, RowAutoHeightModule, RowStyleModule, TooltipModule, } from "ag-grid-community";
// Consumers pass their own column definitions, so this covers the column features
// host apps use (cellStyle, rowClass, tooltips, autoHeight, flashCells) as well as
// the library's own.
ModuleRegistry.registerModules([
    ClientSideRowModelModule,
    ClientSideRowModelApiModule,
    PaginationModule,
    QuickFilterModule,
    ExternalFilterModule,
    ColumnApiModule,
    ColumnAutoSizeModule,
    RowApiModule,
    RenderApiModule,
    EventApiModule,
    LocaleModule,
    TooltipModule,
    CellStyleModule,
    RowStyleModule,
    RowAutoHeightModule,
    HighlightChangesModule,
]);
export { createGrid, iconOverrides, themeQuartz } from 'ag-grid-community';
