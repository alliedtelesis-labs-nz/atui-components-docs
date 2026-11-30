'use strict';

var index = require('./index-CGs3szDe.js');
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
        return (index.h(index.Host, { key: 'b453770e112131020588b254d5306c9f9c6d843c', class: containerClassname }, index.h("div", { key: 'a5c4064cbe665dd87b488cbd76783596bee66dc6', class: headerClassname, "data-name": "card-header" }, index.h("slot", { key: '6d41c4d8dd90ef7d8408c7ac1bd6cf2064eb8672', name: "card-header" }), (this.card_title || this.subtitle) && (index.h("div", { key: '617f587119ca3d280f2e28d08f0d2ef83055bb11', class: "flex min-w-0 flex-1 flex-col break-words" }, this.card_title && (index.h(TitleHeading, { key: 'a91d527c14354c8f3f4ad3d4e2d6ec29412c5663', "data-name": "card-title", class: TitleHeading }, this.card_title)), this.subtitle && (index.h("p", { key: 'bc22a9fc78587d7ac699fdec3e37169b384cc26b', class: "text-muted text-sm font-normal", "data-name": "card-subtitle" }, this.subtitle)))), index.h("slot", { key: '8e709a3e8b4cd3e8804e43adb38547cf58420ed8', name: "card-header-actions" })), index.h("div", { key: 'df4f2dc21ffe80434348d0a57ff7c49f99b1abb9', class: contentClassname, "data-name": "card-content" }, this.content, index.h("slot", { key: 'f3f5011316b28e7b6f28c1b9969f44f297086c34' })), index.h("div", { key: '6731202c741bd7eba502aa87496fb2bc48080f22', class: footerClassname, "data-name": "card-footer" }, index.h("slot", { key: '5cda86e4d6db0efe29cfbde9070a58cc0d9e3b37', name: "card-footer" }))));
    }
};

exports.at_card = AtCardComponent;
