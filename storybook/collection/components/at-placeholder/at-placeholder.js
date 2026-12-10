import { h, Host } from "@stencil/core";
import { renderChartNoDataImage, renderNoAccessImage, renderNoDataImage, renderNoResultsImage, } from "./placeholder-images";
const placeholderVariants = {
    sizes: {
        xs: 'p-16 flex-row gap-8 flex-wrap',
        sm: 'p-[5vh] flex-col justify-center',
        md: 'p-[10vh] flex-col justify-center',
        lg: 'p-[15vh] flex-col justify-center',
    },
};
/**
 * @category Feedback
 * @description A placeholder component for displaying empty states, skeleton loading, or temporary content. Useful for indicating missing data or content that is still loading.
 *
 * @slot icon - Carbon icon placed in the center of the placeholder
 * @slot - Placed below the content
 * @slot actions - Actions for the empty state, such as the button that adds the first item. At `xs` they sit at the right-hand end of the row, vertically centred, and wrap under the text when the placeholder is narrow; at other sizes they sit below the content.
 */
export class AtPlaceholderComponent {
    /**
     * Size of the placeholder
     */
    size = 'md';
    /**
     * Title to be displayed below the icon
     */
    placeholder_title;
    /**
     * Content to be displayed below the title
     */
    content;
    /**
     * Will show a loading spinner when set
     */
    show_loading_spinner;
    /**
     * Built-in illustration and empty-state situation. Prefer this over
     * slotting your own icon so empty states stay consistent across apps.
     * `no-data` for a collection that is genuinely empty (pair with a create
     * action), `no-results` when a search or filter matched nothing,
     * `no-access` when the emptiness is permission or scope caused,
     * `chart-no-data` for an empty chart surface. A failed load is not a
     * placeholder — use `at-message` with a retry action.
     */
    type = 'none';
    el;
    hasActions = false;
    actionsObserver;
    gradientId = `placeholder-${Math.random().toString(36).substring(2, 11)}`;
    connectedCallback() {
        this.syncHasActions();
        this.actionsObserver?.disconnect();
        this.actionsObserver = new MutationObserver(() => this.syncHasActions());
        this.actionsObserver.observe(this.el, {
            childList: true,
            subtree: true,
        });
    }
    disconnectedCallback() {
        this.actionsObserver?.disconnect();
    }
    syncHasActions() {
        this.hasActions = !!this.el.querySelector('[slot="actions"]');
    }
    componentDidRender() {
        const iconEl = this.el.querySelector(':scope > [slot="icon"], [data-name="placeholder-icon"] > [slot="icon"]');
        if (iconEl) {
            iconEl.size = this.size;
        }
    }
    get placeholderSizeClass() {
        return placeholderVariants.sizes[this.size];
    }
    renderImage() {
        switch (this.type) {
            case 'chart-no-data':
                return renderChartNoDataImage(this.gradientId);
            case 'no-data':
                return renderNoDataImage(this.size);
            case 'no-results':
                return renderNoResultsImage(this.size);
            case 'no-access':
                return renderNoAccessImage(this.size);
            default:
                return null;
        }
    }
    render() {
        return (h(Host, { key: '019a56ef28b7e27ef6962352ef0fc1e35a47c1e6', class: `${this.placeholderSizeClass} bg-surface-foreground text-muted rounded-placeholder relative flex w-full items-center gap-16 text-center`, "data-name": "placeholder-container" }, h("span", { key: 'a13c17e205fc344d017110ea9922d0c76ec6d163', class: "relative z-10 text-slate-300", "data-name": "placeholder-icon" }, h("slot", { key: '4745c58b70cc28bf34bc1ed5c1fae48d44e5e5e7', name: "icon" })), this.type !== 'none' && (h("span", { key: '16f95fe5baa72451840b30053a258ee8b83fd403', class: `z-0 flex justify-center fill-[var(--token-border-muted)] ${this.type === 'chart-no-data' ? 'absolute inset-0' : ''}`, "data-name": "placeholder-image" }, this.renderImage())), h("div", { key: 'cb91bbd50f5daef233129ad9d50cf5188293fd07', class: `border-radius-sm relative z-10 flex flex-col justify-center ${this.size === 'xs' ? 'min-w-0 flex-[1_1_12rem] items-start text-left' : 'items-center text-center'}` }, h("div", { key: '93d94d9540b75007aa8574acb64f32b6505e8869', class: "flex items-center" }, this.show_loading_spinner && (h("at-loading", { key: '302cb75b6d9035b166d4b1c6b0c0ac4b50a540c7', class: "relative mr-8", size: "sm", "data-name": "placeholder-spinner" })), this.placeholder_title && (h("h5", { key: '178b34735ff1c58bd11882dfd97e61dc7028e1c8', class: "text-secondary text-sm font-medium", "data-name": "placeholder-title" }, this.placeholder_title))), h("p", { key: '247271809a6fa60f6cc008283fddc337007745f1', class: "text-secondary text-sm", "data-name": "placeholder-content" }, this.content), h("slot", { key: '084d0d24f3d36276465b5aa1d0684b3be01c6aa5' })), h("div", { key: '51ea2dc273c8779a6ec95d60a98efac723f83f39', class: `relative z-10 flex shrink-0 items-center gap-8 ${this.size === 'xs' ? 'ml-auto' : ''} ${this.hasActions ? '' : 'hidden'}`, "data-name": "placeholder-actions" }, h("slot", { key: '0262104f364ce97e36ae01eaad07735d708ceee4', name: "actions" }))));
    }
    static get is() { return "at-placeholder"; }
    static get properties() {
        return {
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtPlaceholderSize",
                    "resolved": "\"lg\" | \"md\" | \"sm\" | \"xs\"",
                    "references": {
                        "AtPlaceholderSize": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-placeholder/at-placeholder.tsx",
                            "id": "src/components/at-placeholder/at-placeholder.tsx::AtPlaceholderSize"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Size of the placeholder"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "size",
                "defaultValue": "'md'"
            },
            "placeholder_title": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Title to be displayed below the icon"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "placeholder_title"
            },
            "content": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Content to be displayed below the title"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "content"
            },
            "show_loading_spinner": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Will show a loading spinner when set"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "show_loading_spinner"
            },
            "type": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtPlaceholderType",
                    "resolved": "\"chart-no-data\" | \"no-access\" | \"no-data\" | \"no-results\" | \"none\"",
                    "references": {
                        "AtPlaceholderType": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-placeholder/at-placeholder.tsx",
                            "id": "src/components/at-placeholder/at-placeholder.tsx::AtPlaceholderType"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Built-in illustration and empty-state situation. Prefer this over\nslotting your own icon so empty states stay consistent across apps.\n`no-data` for a collection that is genuinely empty (pair with a create\naction), `no-results` when a search or filter matched nothing,\n`no-access` when the emptiness is permission or scope caused,\n`chart-no-data` for an empty chart surface. A failed load is not a\nplaceholder \u2014 use `at-message` with a retry action."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "type",
                "defaultValue": "'none'"
            }
        };
    }
    static get states() {
        return {
            "hasActions": {}
        };
    }
    static get elementRef() { return "el"; }
}
