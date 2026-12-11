export class AtTableEmptyStateOverlay {
    el;
    placeholder;
    actionButton;
    onAction;
    resizeObserver;
    onAttachedChange;
    init(params) {
        this.el = document.createElement('div');
        this.el.className = 'pointer-events-auto w-full';
        this.el.setAttribute('data-name', 'no-data-overlay');
        this.applyEmptyState(params);
        this.resizeObserver = new ResizeObserver(() => {
            const height = this.el.offsetHeight;
            if (height > 0) {
                params.onHeightChange(height);
            }
        });
        this.resizeObserver.observe(this.el);
        this.onAttachedChange = params.onAttachedChange;
        this.onAttachedChange(true);
    }
    getGui() {
        return this.el;
    }
    refresh(params) {
        this.applyEmptyState(params);
    }
    destroy() {
        this.resizeObserver.disconnect();
        this.onAttachedChange(false);
    }
    applyEmptyState(emptyState) {
        if (!this.placeholder || !!emptyState.action !== !!this.actionButton) {
            this.replacePlaceholder(!!emptyState.action);
        }
        this.placeholder.type = emptyState.type;
        this.placeholder.placeholder_title = emptyState.title;
        this.placeholder.content = emptyState.content;
        if (this.actionButton) {
            this.actionButton.label = emptyState.action.label;
        }
        this.onAction = emptyState.action?.onClick;
    }
    /**
     * at-placeholder renders without shadow DOM, so a child appended after it
     * upgrades never reaches its `actions` slot. The button goes in before the
     * placeholder is attached, and a change in whether there is an action
     * swaps in a new placeholder.
     */
    replacePlaceholder(hasAction) {
        const placeholder = document.createElement('at-placeholder');
        placeholder.size = 'md';
        this.actionButton = undefined;
        if (hasAction) {
            const button = document.createElement('at-button');
            button.slot = 'actions';
            button.type = 'secondaryOutline';
            button.setAttribute('data-name', 'no-data-overlay-action');
            button.addEventListener('atuiClick', () => this.onAction?.());
            placeholder.appendChild(button);
            this.actionButton = button;
        }
        if (this.placeholder) {
            this.placeholder.replaceWith(placeholder);
        }
        else {
            this.el.appendChild(placeholder);
        }
        this.placeholder = placeholder;
    }
}
