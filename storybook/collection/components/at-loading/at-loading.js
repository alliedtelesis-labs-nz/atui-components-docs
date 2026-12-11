import { h, Host } from "@stencil/core";
const loadingVariants = {
    type: {
        default: 'text-active',
        error: 'text-destructive-foreground',
        secondary: 'text-foreground',
        current: 'text-current',
    },
    size: {
        sm: 'text-sm',
        md: 'text-body',
        lg: 'text-xl',
    },
    spinnerSize: {
        sm: 'h-16 w-16 border',
        md: 'h-32 w-32 border-2',
        lg: 'h-64 w-64 border-4',
    },
};
const spinnerBorderPerType = {
    default: 'border-active',
    error: 'border-destructive-foreground',
    secondary: 'border-foreground',
    current: 'border-current',
};
/**
 * @category Feedback
 * @description A versatile loading component with multiple animation types including spinner, dots, typing, wave, and thinking indicators. Use for indicating ongoing processes or data fetching states across different contexts.
 * @slot - Label content rendered beside the animation
 */
export class AtLoadingComponent {
    /**
     * Type of loading animation to display
     */
    variant = 'spinner';
    /**
     * Visual type/color of the loading indicator. `current` inherits the surrounding text colour.
     */
    type = 'default';
    /**
     * Size of the loading indicator
     */
    size = 'md';
    el;
    get typeClasses() {
        return loadingVariants.type[this.type];
    }
    get sizeClasses() {
        return loadingVariants.size[this.size];
    }
    get spinnerSizeClasses() {
        return loadingVariants.spinnerSize[this.size];
    }
    get hasSlottedLabel() {
        return !!this.el.textContent?.trim();
    }
    get defaultLabel() {
        return this.variant === 'typing' ? 'Typing' : 'Loading';
    }
    renderSpinner() {
        const borderColor = spinnerBorderPerType[this.type];
        return (h("span", { class: `${borderColor} ${this.spinnerSizeClasses} inline-block animate-spin rounded-full border-solid border-e-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]`, "data-name": "loading-spinner" }));
    }
    renderShapes(name, shapeClasses, delays) {
        return (h("span", { class: `${this.typeClasses} flex items-center gap-4`, "data-name": name }, delays.map((delay) => (h("span", { class: `${shapeClasses} inline-block rounded-full bg-current`, style: { animationDelay: `${delay}ms` }, "data-name": "loading-shape" })))));
    }
    renderIndicator() {
        switch (this.variant) {
            case 'typing':
                return this.renderShapes('loading-typing', 'h-4 w-4 animate-[typing_1s_infinite] motion-reduce:animate-none', [0, 250, 500]);
            case 'dots':
                return this.renderShapes('loading-dots', 'h-4 w-4 animate-[bounce-dots_1s_infinite] motion-reduce:animate-none', [0, 250, 500]);
            case 'wave':
                return this.renderShapes('loading-wave', 'h-16 w-4 animate-[wave_1s_infinite] motion-reduce:animate-none', [0, 100, 200, 300, 400]);
            case 'spinner':
            default:
                return this.renderSpinner();
        }
    }
    render() {
        return (h(Host, { key: '7dc7cf3357b98ab62a44101d9df99da2fa7156ee', class: `${this.sizeClasses} inline-flex items-center gap-8`, role: "status", "aria-label": this.hasSlottedLabel ? undefined : this.defaultLabel }, this.renderIndicator(), h("slot", { key: 'e0d9c4e4461d3012bef4b99cc78797b589334df6' })));
    }
    static get is() { return "at-loading"; }
    static get originalStyleUrls() {
        return {
            "$": ["at-loading.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["at-loading.css"]
        };
    }
    static get properties() {
        return {
            "variant": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtLoadingVariant",
                    "resolved": "\"dots\" | \"spinner\" | \"typing\" | \"wave\"",
                    "references": {
                        "AtLoadingVariant": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-loading/at-loading.tsx",
                            "id": "src/components/at-loading/at-loading.tsx::AtLoadingVariant"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Type of loading animation to display"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "variant",
                "defaultValue": "'spinner'"
            },
            "type": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtLoadingType",
                    "resolved": "\"current\" | \"default\" | \"error\" | \"secondary\"",
                    "references": {
                        "AtLoadingType": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-loading/at-loading.tsx",
                            "id": "src/components/at-loading/at-loading.tsx::AtLoadingType"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Visual type/color of the loading indicator. `current` inherits the surrounding text colour."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "type",
                "defaultValue": "'default'"
            },
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtLoadingSize",
                    "resolved": "\"lg\" | \"md\" | \"sm\"",
                    "references": {
                        "AtLoadingSize": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-loading/at-loading.tsx",
                            "id": "src/components/at-loading/at-loading.tsx::AtLoadingSize"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Size of the loading indicator"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "size",
                "defaultValue": "'md'"
            }
        };
    }
    static get elementRef() { return "el"; }
}
