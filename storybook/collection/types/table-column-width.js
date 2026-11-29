/**
 * Recommended starting widths, in px with cell padding included, for table columns whose
 * values have a known shape. Use one as `initialWidth`, with no `flex`, and keep `minWidth`
 * at or below it so the user can resize the column both ways. Use another width where the
 * data needs one.
 */
export const AtTableColumnWidth = {
    GLYPH: 48,
    ACTIONS_MENU: 56,
    PERCENTAGE: 80,
    COUNT: 90,
    DURATION: 100,
    VERSION: 120,
    DATE: 120,
    STATUS_CHIP: 120,
    RELATIVE_TIME: 130,
    IPV4: 140,
    SERIAL: 150,
    MAC: 160,
    DATE_TIME: 190,
};
/** Minimum widths, in px, for `flex` columns whose values have no fixed length. */
export const AtTableFlexMinWidth = {
    NAME: 150,
    DESCRIPTION: 240,
};
