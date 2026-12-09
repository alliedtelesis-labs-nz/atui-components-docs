import { r as registerInstance, c as createEvent, a as getElement, h, H as Host } from './index-Qjyykuf9.js';

const atResizablePanelCss = () => `at-resizable-panel{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:auto}at-resizable-panel.is-collapsed{overflow:hidden}`;

const AtResizablePanelComponent = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.atuiResize = createEvent(this, "atuiResize", 7);
        this.atuiCollapse = createEvent(this, "atuiCollapse", 7);
    }
    get el() { return getElement(this); }
    /**
     * Initial flex-basis percentage. Omit to let the panel size itself to its content instead of participating in the resize percentages.
     * A panel that leaves its group and rejoins with the same `id` comes back at the size it left with instead. Set an `id` on a panel a framework re-creates (an Angular `@if`): a generated id changes with each new element.
     */
    default_size;
    /** Minimum flex-basis percentage a drag or keyboard nudge can shrink this panel to. */
    min_size = 10;
    /** Maximum flex-basis percentage a drag or keyboard nudge can grow this panel to. */
    max_size = 100;
    /** Enables snap-to-collapsed behavior once a drag pushes this panel near its min_size. */
    collapsible = false;
    /** Flex-basis percentage this panel snaps to once collapsed. */
    collapsed_size = 0;
    isCollapsed = false;
    /** Fires whenever this panel's size changes, with the new flex-basis percentage (null while unsized). */
    atuiResize;
    /** Fires when this panel's collapsed state changes, with the new isCollapsed value. */
    atuiCollapse;
    group = null;
    currentSize = null;
    groupOwner;
    hasLoaded = false;
    joinAttempt = 0;
    async componentWillLoad() {
        if (!this.el.id) {
            this.el.id = `resizable-panel-${Math.random().toString(36).substring(2, 11)}`;
        }
        await this.joinGroup();
    }
    async componentDidLoad() {
        this.hasLoaded = true;
        // A panel removed and re-inserted while it was still loading abandoned its first join.
        if (!this.group && this.el.isConnected) {
            await this.joinGroup();
        }
        this.listenToGroup();
    }
    async connectedCallback() {
        if (!this.hasLoaded)
            return;
        await this.joinGroup();
        this.listenToGroup();
    }
    disconnectedCallback() {
        this.group?.removeEventListener('atuiResizableChange', this.handleGroupChange);
        if (this.groupOwner) {
            this.group?.unregisterPanel(this.el.id, this.groupOwner);
        }
        this.group = null;
        this.groupOwner = undefined;
        this.joinAttempt++;
    }
    async joinGroup() {
        const attempt = ++this.joinAttempt;
        const group = this.el.parentElement?.closest('at-resizable-group');
        this.group = group;
        if (!group)
            return;
        const owner = await group.registerPanel(this.el.id, this.el, {
            defaultSize: this.default_size,
            minSize: this.min_size,
            maxSize: this.max_size,
            collapsible: this.collapsible,
            collapsedSize: this.collapsed_size,
        });
        // The panel was removed (or removed and re-inserted) while registerPanel was pending,
        // so disconnectedCallback had no owner token to unregister this registration with.
        if (attempt !== this.joinAttempt) {
            await group.unregisterPanel(this.el.id, owner);
            return;
        }
        this.groupOwner = owner;
        const state = await group.getPanelState(this.el.id);
        if (state && attempt === this.joinAttempt) {
            this.applyGroupState(state);
        }
    }
    applyGroupState(entry) {
        const hasResized = entry.size !== this.currentSize;
        const hasToggledCollapse = entry.isCollapsed !== this.isCollapsed;
        this.currentSize = entry.size;
        this.isCollapsed = entry.isCollapsed;
        if (!this.hasLoaded)
            return;
        if (hasResized)
            this.atuiResize.emit(entry.size);
        if (hasToggledCollapse)
            this.atuiCollapse.emit(entry.isCollapsed);
    }
    listenToGroup() {
        this.group?.addEventListener('atuiResizableChange', this.handleGroupChange);
    }
    /** Collapses this panel, if collapsible. No-op otherwise. */
    async collapse() {
        await this.group?.collapsePanel(this.el.id);
    }
    /** Expands this panel from its collapsed state. */
    async expand() {
        await this.group?.expandPanel(this.el.id);
    }
    /** Returns whether this panel is currently collapsed. */
    async getIsCollapsed() {
        return this.isCollapsed;
    }
    handleGroupChange = (event) => {
        const entry = event.detail.find((candidate) => candidate.id === this.el.id);
        if (entry)
            this.applyGroupState(entry);
    };
    render() {
        return (h(Host, { key: '67e5d1498a8733107949433100e2cc16b71ea6ec', "data-name": "resizable-panel", "data-collapsed": this.isCollapsed ? 'true' : 'false', role: "group" }, h("slot", { key: 'ac2e9a5d2d0d03c2a0a18140c1bb63980d481835' })));
    }
};
AtResizablePanelComponent.style = atResizablePanelCss();

export { AtResizablePanelComponent as at_resizable_panel };
