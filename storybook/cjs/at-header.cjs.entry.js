'use strict';

var index = require('./index-C-DTFreU.js');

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
        return (index.h(index.Host, { key: '88bb3c5edbbde16e29b893950e3a1e15ac3031c7', class: `flex flex-row flex-wrap items-center justify-between gap-8 overflow-hidden ${this.padding ? 'p-16' : ''} ${this.border ? 'border-muted border-b' : ''}` }, index.h("div", { key: '1d6454257cfe82b588dbda3f81facb3b6cd2f43f', class: "flex items-center gap-8 overflow-hidden" }, index.h("slot", { key: '6e212509193a4ca98e5d1aeb7587a277aa179bce', name: "title-prefix" }), index.h("div", { key: '44d52253fbf40dbc516d0aaab3936203a580dffc', class: "flex flex-grow flex-col overflow-hidden" }, index.h("div", { key: '31f180b1ce9c40ae8163d8f33d1b44c60068e51d', class: `${this.size} flex items-center`, "data-name": "header-title-wrapper" }, this.header_title && (index.h(HeadingTag, { key: '9c36f84eac91e3f3983ae7b58a6b1f9aaffca0df', class: "flex items-center gap-8 truncate", "data-name": "header-title" }, index.h("slot", { key: 'ec75f730c929d1f7f49271ee31a5e0278e99184c', name: "icon" }), this.header_title)), index.h("slot", { key: 'bb39b7af302818f99f5209708ae2bf7152617a3a', name: "title-suffix" })), index.h("slot", { key: 'b4dd71205de9bdf4940f1954fe1ea443d630320b', name: "custom-title" }), this.subtitle && (index.h("span", { key: '53114fbe58e6fedad1c18d00b0f8d0e36845c461', class: "text-secondary truncate text-sm font-normal", "data-name": "header-subtitle" }, this.subtitle)), index.h("slot", { key: '04160ac8ad6d0e20342474a8c0614fcf805577c5', name: "subtitle-content" }))), index.h("div", { key: 'ffa571c62a46f7ded3852e3091d830f4c5ffa6ff', class: 'flex items-center gap-8' }, index.h("slot", { key: 'a4bbaa6f280c0081a10c37584620c070692c868d', name: 'actions' }))));
    }
};

exports.at_header = AtHeader;
