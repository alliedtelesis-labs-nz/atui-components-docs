export function readRowTops(api) {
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
export function closeMenusInMovedRows(tableEl, previousTops, currentTops) {
    currentTops.forEach((top, rowId) => {
        if (previousTops.has(rowId) && previousTops.get(rowId) !== top) {
            closeOpenMenusInRow(tableEl, rowId);
        }
    });
}
