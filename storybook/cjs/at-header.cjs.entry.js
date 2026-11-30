'use strict';

var index = require('./index-CGs3szDe.js');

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
        return (index.h(index.Host, { key: '782fb7e112beb2f9e656eaed0189fe4e4954448f', class: `flex flex-row flex-wrap items-center justify-between gap-8 overflow-hidden ${this.padding ? 'p-16' : ''} ${this.border ? 'border-muted border-b' : ''}` }, index.h("div", { key: '0d98f7cc8dd08c37e6df589fee0e0f5ce271445b', class: "flex items-center gap-8 overflow-hidden" }, index.h("slot", { key: 'd6c018f53cc0ac688e7ca9b87ba37e4e90a8066b', name: "title-prefix" }), index.h("div", { key: '89ea798ba3173f70f3081e739a4f1f29ab34e4b1', class: "flex flex-grow flex-col overflow-hidden" }, index.h("div", { key: '414be63fad6ca6d920df05a1d31b8510127aab68', class: `${this.size} flex items-center`, "data-name": "header-title-wrapper" }, this.header_title && (index.h(HeadingTag, { key: 'ca12f317767f87b9d3842fa05a93a5835bf395f4', class: "flex items-center gap-8 truncate", "data-name": "header-title" }, index.h("slot", { key: 'a1eb3d7ae83ba3359d6356ea55673d0653aed118', name: "icon" }), this.header_title)), index.h("slot", { key: 'ab2983387a536bc2538fe31043ed360da6e90c44', name: "title-suffix" })), index.h("slot", { key: '267b5a7f31b988d9491ff074861208aa6ea55e9a', name: "custom-title" }), this.subtitle && (index.h("span", { key: 'f08761322b7e5a3944137dc80dee44aaa418bae5', class: "text-secondary truncate text-sm font-normal", "data-name": "header-subtitle" }, this.subtitle)), index.h("slot", { key: 'a22297643bd2b73598580479279e02502f755904', name: "subtitle-content" }))), index.h("div", { key: '29307024301ca6af16d89f704cce13fc48d03a18', class: 'flex items-center gap-8' }, index.h("slot", { key: '73e0eda287ccde6a4270e6cd92212f3483b6d9fe', name: 'actions' }))));
    }
};

exports.at_header = AtHeader;
