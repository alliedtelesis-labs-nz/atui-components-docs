/**
 * Recommended starting widths, in px with cell padding included, for table columns whose
 * values have a known shape. Use one as `initialWidth`, with no `flex`, and keep `minWidth`
 * at or below it so the user can resize the column both ways. Use another width where the
 * data needs one.
 */
export declare const AtTableColumnWidth: {
    readonly GLYPH: 48;
    readonly ACTIONS_MENU: 56;
    readonly PERCENTAGE: 80;
    readonly COUNT: 90;
    readonly DURATION: 100;
    readonly VERSION: 120;
    readonly DATE: 120;
    readonly STATUS_CHIP: 120;
    readonly RELATIVE_TIME: 130;
    readonly IPV4: 140;
    readonly SERIAL: 150;
    readonly MAC: 160;
    readonly DATE_TIME: 190;
};
/** Minimum widths, in px, for `flex` columns whose values have no fixed length. */
export declare const AtTableFlexMinWidth: {
    readonly NAME: 150;
    readonly DESCRIPTION: 240;
};
