'use strict';

var index = require('./index-COMZY49T.js');

const AtHeader = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * Size of the header.
     */
    size = 'h1';
    /**
     * Title of the header.
     */
    header_title;
    /**
     * Subtitle of the header.
     */
    subtitle;
    /**
     * Adds a border to the bottom of the header.
     */
    border;
    /**
     * Adds 16 pixels of padding to the header element
     */
    padding = true;
    render() {
        const validHeadings = [
            'h1',
            'h2',
            'h3',
            'h4',
            'h5',
            'h6',
        ];
        const HeadingTag = validHeadings.includes(this.size)
            ? this.size
            : 'div';
        return (index.h(index.Host, { key: '3c04279dc17cbcd474e961e020cef7a43065e338', class: `flex flex-row flex-wrap items-center justify-between gap-8 overflow-hidden ${this.padding ? 'p-16' : ''} ${this.border ? 'border-muted border-b' : ''}` }, index.h("div", { key: '7949fb76666601d9b3e4688e964b6c8f74a095c4', class: "flex items-center gap-8 overflow-hidden" }, index.h("slot", { key: 'e4c0c935f515a681cc32b6b6b998cd4f95a2e687', name: "title-prefix" }), index.h("div", { key: '12816ac2eace0077e243fd859cffd73cbaff56cb', class: "flex flex-grow flex-col overflow-hidden" }, index.h("div", { key: 'ff61bdafa7d502898a39bd620bd338193ad51555', class: `${this.size} flex items-center`, "data-name": "header-title-wrapper" }, this.header_title && (index.h(HeadingTag, { key: '30c63b8e8e06936e29136807fa5888ac3fd00c18', class: "flex items-center gap-8 truncate", "data-name": "header-title" }, index.h("slot", { key: 'a45e32510b04058c750499b33ea0fdbd5de5f6cf', name: "icon" }), this.header_title)), index.h("slot", { key: '174240c7d20dfa561b324fcf45f8fdb5e5aca8a6', name: "title-suffix" })), index.h("slot", { key: 'db8ba53aba776846d7300974dfad34e55aa24dac', name: "custom-title" }), this.subtitle && (index.h("span", { key: 'f864a92339b7af8fe90a0c95db596a2451e46f70', class: "text-secondary truncate text-sm font-normal", "data-name": "header-subtitle" }, this.subtitle)), index.h("slot", { key: '452fcd0e60b0598fa9bdb112e9e0f78c1929123f', name: "subtitle-content" }))), index.h("div", { key: '3d369d8967affc4aae1aa7c7a08da3062c736f79', class: 'flex items-center gap-8' }, index.h("slot", { key: '3f85b1dda3324bb2750e5a83b7c8b28b54bbf456', name: 'actions' }))));
    }
};

exports.at_header = AtHeader;
