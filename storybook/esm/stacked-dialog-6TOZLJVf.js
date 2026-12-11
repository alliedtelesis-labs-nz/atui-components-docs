function isInDialogStackedAbove(target, ownDialog) {
    if (!(target instanceof Element))
        return false;
    const targetDialog = target.closest('dialog[open]');
    return (!!targetDialog &&
        targetDialog !== ownDialog &&
        !targetDialog.contains(ownDialog));
}

export { isInDialogStackedAbove as i };
