'use strict';

var index = require('./index-BKYJP74Y.js');
var classlist = require('./classlist-BPb95vgj.js');

const validTitleSizes = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
const containerVariantsConfig = {
    variants: {
        shadow: {
            none: 'shadow-none',
            sm: 'shadow-sm',
            lg: 'shadow-lg',
        },
    },
};
const contentVariantsConfig = {
    variants: {
        padding: {
            true: 'px-16 pt-8 pb-16',
            false: 'p-0',
        },
        overflow: {
            true: 'overflow-y-auto',
            // Scrolls only when the host resolved a scroll value from an
            // enclosing at-dialog; resolves to visible everywhere else.
            false: '[overflow-y:var(--at-card-body-overflow-resolved)]',
        },
    },
};
const headerVariantsConfig = {
    variants: {
        sticky: {
            true: 'bg-card-background sticky top-0 backdrop-blur',
            false: '',
        },
    },
};
const footerVariantsConfig = {
    variants: {
        sticky: {
            true: 'bg-card-background/80 sticky bottom-0 backdrop-blur',
            false: '',
        },
    },
};
const AtCardComponent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * Title of the card.
     */
    card_title;
    /**
     * Subtitle of the card, placed below title.
     */
    subtitle;
    /**
     * Content of the card, placed below title, and subtitle.
     */
    content;
    /**
     * When true the content area scrolls its own overflow (overflow-y auto),
     * keeping sticky headers/footers visible. When false, content that
     * exceeds the card is clipped, except inside an `at-dialog`, where it
     * always scrolls.
     */
    overflow_content = false;
    /**
     * Display header persistently at top of card.
     */
    sticky_header = true;
    /**
     * Display footer persistently at bottom of card.
     */
    sticky_footer = true;
    /**
     * Apply or remove padding form the card content area.
     */
    padding = true;
    /**
     * Box-shadow around card.
     */
    shadow = 'none';
    /**
     * Size of the title. Sets both its heading level and its text size.
     */
    title_size = 'h4';
    render() {
        // Inside an at-dialog the host is capped by the `at-dialog at-card` rule
        // in directives.scss. Here it resolves the body's overflow from the var
        // at-dialog publishes; elsewhere the var is unset and it resolves to
        // visible, leaving the card unchanged.
        const getContainerClassname = classlist.classlist('relative bg-card-background border-muted flex flex-col overflow-hidden rounded-lg [--at-card-body-overflow-resolved:var(--at-card-content-overflow,visible)]', containerVariantsConfig);
        const containerClassname = getContainerClassname({
            shadow: this.shadow,
        });
        const getHeaderClassname = classlist.classlist('flex-wrap hide-empty relative z-20 flex items-center justify-between gap-8 rounded-t-lg p-16', headerVariantsConfig);
        const headerClassname = getHeaderClassname({
            sticky: this.sticky_header,
        });
        // The body resets the public vars so a nested card gets no cap and no
        // scrollbar of its own. The reset sits here, not on the host, so it
        // never overrides the value this card's host has already resolved.
        const getContentClassname = classlist.classlist('relative flex flex-auto flex-col min-h-0 [--at-dialog-max-height:initial] [--at-dialog-max-width:initial] [--at-card-content-overflow:initial]', contentVariantsConfig);
        const contentClassname = getContentClassname({
            padding: this.padding,
            overflow: this.overflow_content,
        });
        const getFooterClassname = classlist.classlist('hide-empty z-10 p-16', footerVariantsConfig);
        const footerClassname = getFooterClassname({
            sticky: this.sticky_footer,
        });
        const TitleHeading = validTitleSizes.includes(this.title_size)
            ? this.title_size
            : 'h4';
        return (index.h(index.Host, { key: '8c5e639970c68c00b6edd42bb8510a1bc377c3ca', class: containerClassname }, index.h("div", { key: '9ab17a74bd72fbf5f2958abec8f0f80b7f040394', class: headerClassname, "data-name": "card-header" }, index.h("slot", { key: '1da71ed1f2e314eee49ba13b7b32a82661111fbc', name: "card-header" }), (this.card_title || this.subtitle) && (index.h("div", { key: '077cc34e1894e20284a65eb3183896f857fc12dc', class: "flex min-w-0 flex-1 flex-col break-words" }, this.card_title && (index.h(TitleHeading, { key: '20cab72ecb77d361af90b1659f93f8af13c9ce2a', "data-name": "card-title", class: TitleHeading }, this.card_title)), this.subtitle && (index.h("p", { key: '1ca60400b54510ad828ca6f28bf3bd3fd58e4dfe', class: "text-muted text-sm font-normal", "data-name": "card-subtitle" }, this.subtitle)))), index.h("slot", { key: '61c8cc8b7b2aae4703a05155ce82b531e22e97b2', name: "card-header-actions" })), index.h("div", { key: 'c4462c24cd2ea0f2a880bd2b43020509e2ddbd12', class: contentClassname, "data-name": "card-content" }, this.content, index.h("slot", { key: 'e4b880a84137b4bb3485311889e9e3c6c7ed9cb2' })), index.h("div", { key: '4ab089b6d1800049bc047e49978170b3320a3952', class: footerClassname, "data-name": "card-footer" }, index.h("slot", { key: '2eae1b4104d1cf6d12210033b89a9caada53da62', name: "card-footer" }))));
    }
};

exports.at_card = AtCardComponent;
