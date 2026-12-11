'use strict';

function isInDialogStackedAbove(target, ownDialog) {
    if (!(target instanceof Element))
        return false;
    const targetDialog = target.closest('dialog[open]');
    return (!!targetDialog &&
        targetDialog !== ownDialog &&
        !targetDialog.contains(ownDialog));
}

exports.isInDialogStackedAbove = isInDialogStackedAbove;
