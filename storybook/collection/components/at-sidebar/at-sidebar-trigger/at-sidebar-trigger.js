import { h, Host } from "@stencil/core";
import { fetchTranslations } from "../../../utils/translation";
/**
 * @category Navigation
 * @description A sidebar trigger component for the sidebar. Nested inside an at-sidebar, it addresses its closest ancestor; given a `data-sidebar` attribute matching a target at-sidebar's `trigger_id`, it addresses that sidebar remotely instead.
 */
export class AtSidebarTriggerComponent {
    el;
    isOpen = false;
    translations;
    provider;
    providerObserver;
    async updateIsOpen() {
        if (this.provider && typeof this.provider.getIsOpen === 'function') {
            this.isOpen = await this.provider.getIsOpen();
        }
    }
    async toggleSidebar() {
        if (this.provider &&
            typeof this.provider.toggleSidebar === 'function') {
            await this.provider.toggleSidebar();
            await this.updateIsOpen();
        }
    }
    handleKeyDown = (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.el.click();
        }
    };
    async componentWillLoad() {
        this.translations = await fetchTranslations(this.el);
    }
    async componentDidLoad() {
        const remoteId = this.el.dataset.sidebar;
        if (remoteId) {
            await this.resolveRemoteProvider(remoteId);
        }
        else {
            this.provider = this.el.closest('at-sidebar');
            await this.bindProvider();
        }
    }
    /**
     * The target at-sidebar can still be registering its trigger_id (still
     * loading, or appended to the DOM after this trigger) when this component's
     * own componentDidLoad runs — a single lookup here would permanently miss
     * it. Mirrors at-sidebar.tsx's own scanForTriggers retry for the same
     * reason: watch until a match with this trigger_id shows up, however late.
     */
    async resolveRemoteProvider(remoteId) {
        const findMatch = () => document.querySelector(`at-sidebar[trigger_id="${CSS.escape(remoteId)}"]`);
        const match = findMatch();
        if (match) {
            this.provider = match;
            await this.bindProvider();
            return;
        }
        console.warn(`at-sidebar-trigger: No at-sidebar found with trigger_id="${remoteId}" yet — will keep watching for one.`);
        this.providerObserver = new MutationObserver(() => {
            const found = findMatch();
            if (!found)
                return;
            this.providerObserver?.disconnect();
            this.providerObserver = undefined;
            this.provider = found;
            void this.bindProvider();
        });
        this.providerObserver.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['trigger_id'],
        });
    }
    async bindProvider() {
        if (!this.provider)
            return;
        await this.updateIsOpen();
        this.provider.addEventListener('atuiSidebarChange', this.handleSidebarChange);
    }
    disconnectedCallback() {
        this.providerObserver?.disconnect();
        if (this.provider) {
            this.provider.removeEventListener('atuiSidebarChange', this.handleSidebarChange);
        }
    }
    handleSidebarChange = (event) => {
        this.isOpen = event.detail;
    };
    render() {
        return (h(Host, { key: '18f03e7842141fbd43613242fb77576ac40ed902', role: "button", "data-name": "sidebar-trigger", tabIndex: 0, "aria-label": this.translations?.ATUI?.SIDEBAR?.TOGGLE, onKeyDown: this.handleKeyDown, onClick: () => this.toggleSidebar() }, this.isOpen !== undefined && (h("at-icon", { key: '2b59d76256079bfb62060b4d814dc2d621fc949e', name: this.isOpen ? 'menu_collapse' : 'menu_expand', size: "22" })), h("div", { key: '825f097a42ac83da1d5f4a0aea152a4bfbc72a4f', class: "focus-indicator", "data-name": "focus-indicator", role: "presentation" })));
    }
    static get is() { return "at-sidebar-trigger"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["./at-sidebar-trigger.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["at-sidebar-trigger.css"]
        };
    }
    static get states() {
        return {
            "isOpen": {},
            "translations": {}
        };
    }
    static get elementRef() { return "el"; }
}
