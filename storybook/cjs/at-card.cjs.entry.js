'use strict';

var index = require('./index-CiVhNF3R.js');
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
        return (index.h(index.Host, { key: '679afd5d599edbb1cefb3162fa91cf2136076391', class: containerClassname }, index.h("div", { key: '336a7dc1cfce62425704fd5f673495ab06c5c531', class: headerClassname, "data-name": "card-header" }, index.h("slot", { key: '4e6758ef5d15e92e4b3c6d6fe93eadd8b0fd7c18', name: "card-header" }), (this.card_title || this.subtitle) && (index.h("div", { key: 'acc1fda900a03bee0e4a1c7b209420ab517948d6', class: "flex min-w-0 flex-1 flex-col break-words" }, this.card_title && (index.h(TitleHeading, { key: 'a0a03a387ab473a479315359c45cc2f5831fe6fc', "data-name": "card-title", class: TitleHeading }, this.card_title)), this.subtitle && (index.h("p", { key: '17a1842efa3f3fe9e38d128a8e0ef31443bceb09', class: "text-muted text-sm font-normal", "data-name": "card-subtitle" }, this.subtitle)))), index.h("slot", { key: '4e551c885851cfcc7265f035be767e4e8278eb93', name: "card-header-actions" })), index.h("div", { key: '6e726b83aa2cb529fc95dc8d23070b892f989881', class: contentClassname, "data-name": "card-content" }, this.content, index.h("slot", { key: '1589a9fdbd5d315015383eab9c5d3ec8dbdc03ff' })), index.h("div", { key: 'd2fcbc971027b496079c5c99d51acfd80b6761f6', class: footerClassname, "data-name": "card-footer" }, index.h("slot", { key: '8d2f6a80b96549a988c302b2e93f7de96590e74b', name: "card-footer" }))));
    }
};

exports.at_card = AtCardComponent;
