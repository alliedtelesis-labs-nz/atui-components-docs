import { r as registerInstance, a as getElement, h, H as Host } from './index-GTr05QJF.js';

const atResizableHandleCss = () => `at-resizable-handle{position:relative;display:flex;align-items:center;justify-content:center;flex:0 0 auto;background:transparent;outline:none;touch-action:none}at-resizable-handle::before{content:"";position:absolute;background:var(--token-border-muted);transition:background-color 0.15s ease}at-resizable-handle:hover::before,at-resizable-handle[data-dragging=true]::before{background:var(--token-color-brand-primary)}at-resizable-handle:focus-visible{background:var(--token-color-brand-active-light)}at-resizable-handle .grip{position:absolute;border-radius:999px;background:var(--token-border-muted)}at-resizable-handle[aria-orientation=horizontal]{width:8px;cursor:col-resize}at-resizable-handle[aria-orientation=horizontal]::before{top:0;bottom:0;left:3.5px;width:1px}at-resizable-handle[aria-orientation=horizontal] .grip{width:3px;height:24px}at-resizable-handle[aria-orientation=vertical]{height:8px;cursor:row-resize}at-resizable-handle[aria-orientation=vertical]::before{left:0;right:0;top:3.5px;height:1px}at-resizable-handle[aria-orientation=vertical] .grip{width:24px;height:3px}@media (prefers-reduced-motion: reduce){at-resizable-handle::before{transition:none}}`;

const LARGE_NUDGE_PERCENT = 5;
const SMALL_NUDGE_PERCENT = 1;
const AtResizableHandleComponent = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    get el() { return getElement(this); }
    /** Renders a small visual grip indicator on the handle. */
    has_grip = false;
    isDragging = false;
    prevState;
    direction = 'horizontal';
    group = null;
    prevId;
    nextId;
    resolvedForIndex;
    groupObserver;
    hasLoaded = false;
    cachedHandleIndex;
    get handleIndex() {
        if (this.cachedHandleIndex !== undefined) {
            return this.cachedHandleIndex;
        }
        const index = Array.from(this.el.parentElement?.children ?? [])
            .filter((child) => child.tagName.toLowerCase() === 'at-resizable-handle')
            .indexOf(this.el);
        if (index !== -1)
            this.cachedHandleIndex = index;
        return index;
    }
    componentWillLoad() {
        this.findGroup();
    }
    async componentDidLoad() {
        this.hasLoaded = true;
        if (!this.el.isConnected)
            return;
        await this.attachToGroup();
    }
    async connectedCallback() {
        if (!this.hasLoaded)
            return;
        this.findGroup();
        await this.attachToGroup();
    }
    findGroup() {
        this.group = this.el.parentElement?.closest('at-resizable-group');
    }
    async attachToGroup() {
        if (!this.group)
            return;
        this.syncDirection();
        // direction is reflected on the group (see at-resizable-group.tsx), so a runtime change
        // is observable as an attribute mutation — @State keeps clientPos/cursor/keyboard
        // mapping/aria-orientation from getting stuck on whatever direction was set at mount.
        // A childList mutation can move this handle's position among its sibling handles.
        this.groupObserver = new MutationObserver((mutations) => {
            this.syncDirection();
            if (mutations.some((mutation) => mutation.type === 'childList')) {
                this.cachedHandleIndex = undefined;
                void this.resolveAdjacentPanels();
            }
        });
        this.groupObserver.observe(this.group, {
            attributes: true,
            attributeFilter: ['direction'],
            childList: true,
        });
        this.group.addEventListener('atuiResizableChange', this.handleGroupChange);
        await this.resolveAdjacentPanels();
    }
    syncDirection() {
        this.direction = this.group?.direction ?? 'horizontal';
    }
    /**
     * The panels on either side of this handle can still be registering (each awaits an
     * @Method() call on the group) when this handle's own componentDidLoad runs, so the very
     * first lookup can legitimately come back empty. handleGroupChange retries this on every
     * subsequent broadcast until it resolves, and again whenever the handle's index moves.
     */
    async resolveAdjacentPanels() {
        const index = this.handleIndex;
        if (!this.group ||
            (this.resolvedForIndex === index &&
                this.prevId !== undefined &&
                this.nextId !== undefined))
            return;
        const group = this.group;
        const ids = await group.getAdjacentPanelIds(index);
        if (!ids || !this.isStillAt(group, index))
            return;
        this.prevId = ids.prevId;
        this.nextId = ids.nextId;
        this.resolvedForIndex = index;
        const prevState = await group.getPanelState(ids.prevId);
        if (this.isStillAt(group, index))
            this.prevState = prevState;
    }
    isStillAt(group, index) {
        return this.group === group && this.handleIndex === index;
    }
    disconnectedCallback() {
        this.group?.removeEventListener('atuiResizableChange', this.handleGroupChange);
        this.groupObserver?.disconnect();
        // Unmounting mid-drag (route change, conditional removal) means pointerup/pointercancel
        // never fire, so the drag is ended here or the group and body stay in drag mode.
        if (this.isDragging) {
            this.isDragging = false;
            this.group?.endDrag();
            this.clearBodyDragStyles();
        }
        this.prevId = undefined;
        this.nextId = undefined;
        this.resolvedForIndex = undefined;
        this.cachedHandleIndex = undefined;
        this.group = null;
        document.removeEventListener('pointermove', this.handlePointerMove);
        document.removeEventListener('pointerup', this.handlePointerEnd);
        document.removeEventListener('pointercancel', this.handlePointerEnd);
    }
    clearBodyDragStyles() {
        document.body.style.removeProperty('user-select');
        document.body.style.removeProperty('cursor');
    }
    handleGroupChange = (event) => {
        if (this.prevId === undefined ||
            this.nextId === undefined ||
            this.resolvedForIndex !== this.handleIndex) {
            this.resolveAdjacentPanels();
            return;
        }
        const prev = event.detail.find((entry) => entry.id === this.prevId);
        if (prev)
            this.prevState = prev;
    };
    clientPos(event) {
        return this.direction === 'horizontal' ? event.clientX : event.clientY;
    }
    handlePointerDown = (event) => {
        if (!this.group || this.prevId === undefined)
            return;
        event.preventDefault();
        this.isDragging = true;
        this.group.beginDrag(this.handleIndex, this.clientPos(event));
        document.body.style.userSelect = 'none';
        document.body.style.cursor =
            this.direction === 'horizontal' ? 'col-resize' : 'row-resize';
        document.addEventListener('pointermove', this.handlePointerMove);
        document.addEventListener('pointerup', this.handlePointerEnd);
        document.addEventListener('pointercancel', this.handlePointerEnd);
    };
    handlePointerMove = (event) => {
        if (!this.isDragging || !this.group)
            return;
        this.group.updateDrag(this.clientPos(event));
    };
    handlePointerEnd = () => {
        if (!this.isDragging || !this.group)
            return;
        this.isDragging = false;
        this.group.endDrag();
        this.clearBodyDragStyles();
        document.removeEventListener('pointermove', this.handlePointerMove);
        document.removeEventListener('pointerup', this.handlePointerEnd);
        document.removeEventListener('pointercancel', this.handlePointerEnd);
    };
    handleKeyDown = (event) => {
        if (!this.group)
            return;
        const nudgeAmount = event.shiftKey
            ? SMALL_NUDGE_PERCENT
            : LARGE_NUDGE_PERCENT;
        const growKey = this.direction === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
        const shrinkKey = this.direction === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
        switch (event.key) {
            case growKey:
                event.preventDefault();
                this.group.nudge(this.handleIndex, nudgeAmount);
                break;
            case shrinkKey:
                event.preventDefault();
                this.group.nudge(this.handleIndex, -nudgeAmount);
                break;
            case 'Home':
                event.preventDefault();
                this.group.jumpToBound(this.handleIndex, true);
                break;
            case 'End':
                event.preventDefault();
                this.group.jumpToBound(this.handleIndex, false);
                break;
            case 'Enter':
                event.preventDefault();
                void this.toggleAdjacentCollapse();
                break;
        }
    };
    // Queries the group fresh: this.prevState is populated by resolveAdjacentPanels
    // asynchronously and may not have settled yet if Enter is pressed immediately after mount.
    async toggleAdjacentCollapse() {
        if (!this.group)
            return;
        const ids = await this.group.getAdjacentPanelIds(this.handleIndex);
        if (!ids)
            return;
        const [prevEntry, nextEntry] = await Promise.all([
            this.group.getPanelState(ids.prevId),
            this.group.getPanelState(ids.nextId),
        ]);
        const target = prevEntry?.collapsible
            ? { id: ids.prevId, state: prevEntry }
            : nextEntry?.collapsible
                ? { id: ids.nextId, state: nextEntry }
                : null;
        if (!target)
            return;
        if (target.state.isCollapsed) {
            this.group.expandPanel(target.id);
        }
        else {
            this.group.collapsePanel(target.id);
        }
    }
    handleDoubleClick = () => {
        this.group?.resetPair(this.handleIndex);
    };
    render() {
        return (h(Host, { key: '0ba8917b76ef958751fd9836ac61ddea7775f045', "data-name": "resizable-handle", "data-dragging": this.isDragging ? 'true' : 'false', role: "separator", "aria-orientation": this.direction, "aria-controls": [this.prevId, this.nextId]
                .filter(Boolean)
                .join(' '), "aria-valuenow": this.prevState?.size ?? undefined, "aria-valuemin": this.prevState?.minSize ?? 0, "aria-valuemax": this.prevState?.maxSize ?? 100, tabindex: 0, onPointerDown: this.handlePointerDown, onKeyDown: this.handleKeyDown, onDblClick: this.handleDoubleClick }, this.has_grip && (h("div", { key: '7d17c102b04ba45b713b92fb1a2fb53ef51f8cc6', class: "grip", "aria-hidden": "true" }))));
    }
};
AtResizableHandleComponent.style = atResizableHandleCss();

export { AtResizableHandleComponent as at_resizable_handle };
